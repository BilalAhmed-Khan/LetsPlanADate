import React from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {heightPixel, vh, vw, widthPixel} from '../../Utils/helpers';

const VideoGallery = ({
  title,
  source,
  onPlayPress,
}: {
  title: string;
  source: any[];
  onPlayPress?: (index: number) => void;
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <FlatList
        horizontal
        data={source}
        keyExtractor={(_, index) => index.toString()}
        contentContainerStyle={styles.imageList}
        showsHorizontalScrollIndicator={false}
        renderItem={({item, index}) => (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => onPlayPress?.(index)}
            style={styles.videoItem}>
            <Image source={item} style={styles.image} />
            <View style={styles.playIconWrapper}>
              <View style={styles.playIcon} />
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: vh,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 16,
    marginBottom: 8,
  },
  imageList: {
    paddingHorizontal: 16,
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
});

export default VideoGallery;
