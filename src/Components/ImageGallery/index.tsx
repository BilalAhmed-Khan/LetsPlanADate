import React from 'react';
import {View, Text, Image, FlatList, StyleSheet} from 'react-native';
import {heightPixel, widthPixel} from '../../Utils/helpers';

const ImageGallery = ({title, source}: {title: string; source: any[]}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <FlatList
        horizontal
        data={source}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.imageList}
        showsHorizontalScrollIndicator={false}
        renderItem={({item}) => <Image source={item} style={styles.image} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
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
  image: {
    width: widthPixel(106),
    height: heightPixel(106),
    marginRight: 12,
  },
});

export default ImageGallery;
