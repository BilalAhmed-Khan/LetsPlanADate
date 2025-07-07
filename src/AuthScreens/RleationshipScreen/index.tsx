import {FlatList} from 'react-native';
import {images} from '../../Assets/Images';
import Header from '../../Components/Header';
import RelationshipCard from '../../Components/RelationshipCard';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Button from '../../Components/Button';
import {navigate} from '../../Utils/navigation';
import { heightPixel, widthPixel } from '../../Utils/helpers';

const RelationshipScreen = () => {
  const relationshipOptions = [
    {
      id: '1',
      source: images.icons.man,
      containerBgColor: '#FFF0F0',
      conatainerBorder: '#FFB0B0',
      pictureBorder: '#FF4D4D',
      text: 'Serious Marriage',
    },
    {
      id: '2',
      source: images.icons.man,
      containerBgColor: '#FFFCED',
      conatainerBorder: '#FFD001',
      pictureBorder: '#FFD001',
      text: 'Best friend',
    },
    {
      id: '3',
      source: images.icons.man,
      containerBgColor: '#F0F8FF',
      conatainerBorder: '#B0D0FF',
      pictureBorder: '#4D7FFF',
      text: 'Friendship',
    },
    {
      id: '4',
      source: images.icons.woman,
      containerBgColor: '#F3F0FF',
      conatainerBorder: '#C6B7FF',
      pictureBorder: '#806EFF',
      text: 'Marriage',
    },
    {
      id: '5',
      source: images.icons.man,
      containerBgColor: '#F0F8FF',
      conatainerBorder: '#B0D0FF',
      pictureBorder: '#4D7FFF',
      text: 'Friendship',
    },
    {
      id: '6',
      source: images.icons.woman,
      containerBgColor: '#F3F0FF',
      conatainerBorder: '#C6B7FF',
      pictureBorder: '#806EFF',
      text: 'Marriage',
    },
  ];

  return (
    <AppWrapper contentContainerStyle={{paddingTop: '2%'}}>
      <Header
        heading="The Type Of Relationship I'm Looking For."
        headingSize={28}
        subheading="Lorem ipsum dolor sit amet, consectetur adipiscing"
      />
      <FlatList
        data={relationshipOptions}
        keyExtractor={item => item.id}
        numColumns={2}
        renderItem={({item}) => (
          <RelationshipCard
            source={item.source}
            containerBgColor={item.containerBgColor}
            conatainerBorder={item.conatainerBorder}
            pictureBorder={item.pictureBorder}
            text={item.text}
            onPress={() => {}}
          />
        )}
        columnWrapperStyle={{
          // justifyContent: 'space-between',
          marginBottom: heightPixel(16),
          paddingHorizontal: widthPixel(16),
          alignItems: 'center',
          justifyContent: 'center',
          flex:1
        }}
        contentContainerStyle={{
          // backgroundColor:'red'
        }}
        showsVerticalScrollIndicator={false}
      />
      <Button
        text="Next"
        onPress={() => {
          navigate('HobbiesScreen');
        }}
      />
    </AppWrapper>
  );
};

export default RelationshipScreen;
