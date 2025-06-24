import React from 'react';
import {FlatList, View} from 'react-native';
import {images} from '../../Assets/Images';
import Header from '../../Components/Header';
import UploadCard from '../../Components/UploadCard';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {vh, vw} from '../../Utils/helpers';
import {AddMore} from '../../Components/AddMore';
import Button from '../../Components/Button';
import {navigate} from '../../Utils/navigation';

const imageData = [
  {id: '1', source: images.icons.plus},
  {id: '2', source: images.icons.plus},
  {id: '3', source: images.icons.plus},
  {id: '4', source: images.icons.plus},
  {id: '5', source: images.icons.plus},
  {id: '6', source: images.icons.plus},
];

const RecentPictures = () => {
  return (
    <AppWrapper scroll={false} contentContainerStyle={{paddingTop: '25%'}}>
      <Header
        heading="Add Your Recent pictures"
        headingSize={28}
        subheading="These images will be visible on your profile"
      />

      <FlatList
        data={imageData}
        keyExtractor={item => item.id}
        numColumns={3}
        contentContainerStyle={{paddingHorizontal: vw}}
        columnWrapperStyle={{justifyContent: 'space-between', marginBottom: 20}}
        renderItem={({item}) => (
          <View style={{width: '33%'}}>
            <UploadCard source={item.source} />
          </View>
        )}
      />
      <View style={{alignSelf: 'flex-start'}}>
        <AddMore onPress={() => {}} />
      </View>
      <Button
        text="Next"
        onPress={() => {
          navigate('AddVideos');
        }}
        style={{marginTop: '10%'}}
      />
    </AppWrapper>
  );
};

export default RecentPictures;
