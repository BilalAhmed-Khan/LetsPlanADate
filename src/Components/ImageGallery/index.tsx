import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ImageSourcePropType, Image } from 'react-native';
import SafeImage from '../SafeImage';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import Row from '../Row';
import { images } from '../../Assets/Images';

interface ImageGalleryProps {
  title: string;
  source: ImageSourcePropType[];
  samllIcon?: ImageSourcePropType;
  onDelete?: (index: number) => void;
  onEdit?: () => void;
  showDeleteIcon?: boolean;
  onImagePress?: (index: number) => void;
}

const ImageGallery = ({
  title,
  source,
  samllIcon,
  onDelete,
  onEdit,
  showDeleteIcon = true,
  onImagePress,
}: ImageGalleryProps) => {
  return (
    <View style={styles.container}>
      <Row>
        <Text style={styles.title}>{title}</Text>
        {samllIcon && (
          <TouchableOpacity onPress={() => {
            // This will be handled by parent component
            if (onEdit) onEdit();
          }}>
            <Image source={samllIcon} style={styles.flagIcon} />
          </TouchableOpacity>
        )}
      </Row>

      <FlatList
        horizontal
        data={source}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.imageList}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item, index }) => {
          // Ensure item is properly formatted for Image component
          let imageSource: any = images.icons.man2; // Default fallback
          
          try {
            if (typeof item === 'number') {
              // Local image reference
              imageSource = item;
            } else if (typeof item === 'string') {
              const itemStr = String(item);
              const trimmed = itemStr.trim();
              if (trimmed !== '') {
                // String URL
                imageSource = { uri: trimmed };
              }
            } else if (item && typeof item === 'object' && !Array.isArray(item)) {
              // Check if it's { uri: string } format
              const itemAny = item as any;
              if (itemAny.uri !== undefined && itemAny.uri !== null) {
                const uriValue = itemAny.uri;
                if (typeof uriValue === 'string') {
                  const trimmed = uriValue.trim();
                  if (trimmed !== '') {
                    imageSource = { uri: trimmed };
                  }
                }
              } else {
                // Try to extract path or url from raw API object
                const imagePath = itemAny.path || itemAny.url;
                if (imagePath && typeof imagePath === 'string') {
                  const trimmed = imagePath.trim();
                  if (trimmed !== '') {
                    imageSource = { uri: trimmed };
                  }
                }
              }
            }
          } catch (error) {
            console.warn('Error processing image in ImageGallery:', error);
            imageSource = images.icons.man2;
          }
          
          return (
            <View style={styles.imageWrapper}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => onImagePress?.(index)}>
                <SafeImage source={imageSource} style={styles.image} />
              </TouchableOpacity>
            {showDeleteIcon && (
              <TouchableOpacity
                style={styles.deleteIconWrapper}
                onPress={() => onDelete?.(index)}>
                <Image source={images.icons.redbin} style={styles.deleteIcon} />
              </TouchableOpacity>
            )}
          </View>
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: heightPixel(150),
    marginVertical: heightPixel(1),
    marginRight: widthPixel(10),
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    marginRight: widthPixel(10),
    marginBottom: heightPixel(5),
    paddingHorizontal: '5%'
  },
  imageList: {
    paddingHorizontal: '5%',
    alignItems: 'center',
  },
  imageWrapper: {
    position: 'relative',
    marginRight: 12,
  },
  image: {
    width: widthPixel(106),
    height: heightPixel(106),
    borderRadius: 8,
  },
  deleteIconWrapper: {
    width: widthPixel(20),
    height: heightPixel(20),
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: widthPixel(10),
    padding: 2,
  },
  deleteIcon: {
    width: widthPixel(8),
    height: heightPixel(9.56),
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: vh * 0.3,
  },
  flagIcon: {
    width: widthPixel(15),
    height: heightPixel(15),
    resizeMode: 'contain',
    alignSelf: 'flex-end',
    marginBottom: vh,
  },
});

export default ImageGallery;
