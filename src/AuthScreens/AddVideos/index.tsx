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
  {id: '1', source: images.icons.video},
  {id: '2', source: images.icons.video},
  {id: '3', source: images.icons.video},
  {id: '4', source: images.icons.video},
  {id: '5', source: images.icons.video},
  {id: '6', source: images.icons.video},
];

const AddVideos = () => {
  return (
    <AppWrapper scroll={false} contentContainerStyle={{paddingTop: '2%'}}>
      <Header
        heading="Add Your Recent Videos"
        headingSize={28}
        subheading="These videos will be visible on your profile"
      />

      <FlatList
        data={imageData}
        keyExtractor={item => item.id}
        numColumns={3}
        contentContainerStyle={{paddingHorizontal: vw}}
        columnWrapperStyle={{justifyContent: 'space-between', marginBottom: 20}}
        renderItem={({item}) => (
          <View style={{width: '33%'}}>
            <UploadCard source={item.source} visible={true} />
          </View>
        )}
      />
      <View style={{alignSelf: 'flex-start'}}>
        <AddMore onPress={() => {}} />
      </View>
      <Button
        text="Next"
        onPress={() => {
          navigate('VoiceIntroduction');
        }}
        style={{marginTop: '10%'}}
      />
    </AppWrapper>
  );
};

export default AddVideos;
