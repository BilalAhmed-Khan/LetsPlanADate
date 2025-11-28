import React from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ImageSourcePropType,
} from 'react-native';
import { heightPixel, vh, vw, widthPixel } from '../../Utils/helpers';
import Row from '../Row';
import { images } from '../../Assets/Images';
import SafeImage from '../SafeImage';

interface VideoGalleryProps {
  title: string;
  source: any[];
  samllIcon?: ImageSourcePropType;
  onPlayPress?: (index: number) => void;
  onDelete?: (index: number) => void;
  onEdit?: () => void;
  showDelete?: boolean;
}

const VideoGallery = ({
  title,
  source,
  onPlayPress,
  samllIcon,
  onDelete,
  onEdit,
  showDelete = false,
}: VideoGalleryProps) => {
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
        // style={{width:'100%',backgroundColor:'red'}}
        horizontal
        data={source}
        keyExtractor={(_, index) => index.toString()}
        contentContainerStyle={styles.imageList}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <View style={styles.videoItem}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => onPlayPress?.(index)}>
              <Image source={item} style={styles.image} />
              <View style={styles.playIconWrapper}>
                <View style={styles.playIcon} />
              </View>
            </TouchableOpacity>

            {showDelete && (
              <TouchableOpacity
                style={styles.deleteIconWrapper}
                onPress={() => onDelete?.(index)}>
                <Image source={images.icons.redbin} style={styles.deleteIcon} />
              </TouchableOpacity>
            )}
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // marginVertical: vh,
    height: heightPixel(180),
    // marginRight:widthPixel(10),
    // marginVertical:heightPixel(10),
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
  videoItem: {
    position: 'relative',
    marginRight: 12,
  },
  image: {
    width: widthPixel(170),
    height: heightPixel(130),
    borderRadius: vh,
    resizeMode: 'cover',
  },
  playIconWrapper: {
    position: 'absolute',
    top: '35%',
    left: '35%',
    width: 36,
    height: 36,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIcon: {
    width: 0,
    height: 0,
    marginLeft: 4,
    borderTopWidth: 8,
    borderBottomWidth: 8,
    borderLeftWidth: 12,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: 'white',
  },
  flagIcon: {
    width: widthPixel(15),
    height: heightPixel(15),
    resizeMode: 'contain',
    alignSelf: 'flex-end',
    marginBottom: vh,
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
});

export default VideoGallery;
