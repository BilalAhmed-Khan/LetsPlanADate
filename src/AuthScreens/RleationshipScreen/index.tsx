import { FlatList, View } from 'react-native';
import { images } from '../../Assets/Images';
import Header from '../../Components/Header';
import RelationshipCard from '../../Components/RelationshipCard';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Button from '../../Components/Button';
import { navigate } from '../../Utils/navigation';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import { useState } from 'react';
import { useUpdateProfileMutation } from '../../Redux/Apis/User';
import Toast from 'react-native-toast-message';

const RelationshipScreen = () => {

  const [selectedItem, setSelectedItem] = useState<any>(null);
  const relationshipOptions = [
    {
      id: '1',
      source: images.icons.R1,
      containerBgColor: '#FFF0F0',
      conatainerBorder: '#FFB0B0',
      pictureBorder: '#FF4D4D',
      text: 'Serious relationship',
    },
    {
      id: '2',
      source: images.icons.R2,
      containerBgColor: '#DDF1FF',
      conatainerBorder: '#1B9EF6',
      pictureBorder: '#1B9EF6',
      text: 'Marriage',
    },
    {
      id: '3',
      source: images.icons.R3,
      containerBgColor: '#FFFCED',
      conatainerBorder: '#FFD001',
      pictureBorder: '#FFD001',
      text: 'Casual dating',
    },
    {
      id: '4',
      source: images.icons.R4,
      containerBgColor: '#F3F0FF',
      conatainerBorder: '#C6B7FF',
      pictureBorder: '#806EFF',
      text: 'Platonic friendships',
    },
    {
      id: '5',
      source: images.icons.R5,
      containerBgColor: '#FFEDEF',
      conatainerBorder: '#FF8989',
      pictureBorder: '#FF8989',
      text: 'Nothing serious',
    },
    {
      id: '6',
      source: images.icons.R6,
      containerBgColor: '#DDF1FF',
      conatainerBorder: '#1B9EF6',
      pictureBorder: '#1B9EF6',
      text: 'Monogamous',
    },
    {
      id: '7',
      source: images.icons.R7,
      containerBgColor: '#FFFCED',
      conatainerBorder: '#FFD001',
      pictureBorder: '#FFD001',
      text: 'Open to anything',
    },
    {
      id: '8',
      source: images.icons.R8,
      containerBgColor: '#FAF5FF',
      conatainerBorder: '#C488FF',
      pictureBorder: '#C488FF',
      text: 'Non-monogamous',
    },
    {
      id: '9',
      source: images.icons.R9,
      containerBgColor: '#FFEDEF',
      conatainerBorder: '#FF8989',
      pictureBorder: '#FF8989',
      text: 'No strings attached',
    },
    {
      id: '10',
      source: images.icons.R10,
      containerBgColor: '#DDF1FF',
      conatainerBorder: '#1B9EF6',
      pictureBorder: '#1B9EF6',
      text: 'Other',
    },
  ];

  const [updateProfile, { isLoading }] = useUpdateProfileMutation()

  const saveRelationship = async (relation) => {
    const response = await updateProfile({ 'type_of_relationship': relation })
    console.log('saveRelationship response: ', response);

    if (response?.data?.status) {
      navigate('HobbiesScreen');
    }
  }

  return (
    <AppWrapper scroll={false} contentContainerStyle={{ paddingTop: '2%' }}>
      <View style={{ alignSelf: 'flex-start', marginBottom: widthPixel(10) }}>
        <Header
          heading="The Type Of Relationship I'm Looking For."
          headingSize={28}
        // subheading="Lorem ipsum dolor sit amet, consectetur adipiscing"
        />
      </View>

      <FlatList
        data={relationshipOptions}
        keyExtractor={item => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <RelationshipCard
            source={item.source}
            containerBgColor={item.containerBgColor}
            conatainerBorder={item.conatainerBorder}
            pictureBorder={item.pictureBorder}
            text={item.text}
            // onPress={() => {}}
            selected={selectedItem?.id === item.id}
            onPress={() => setSelectedItem(item)}
          />
        )}
        columnWrapperStyle={{
          // justifyContent: 'space-between',
          marginBottom: heightPixel(16),
          paddingHorizontal: widthPixel(16),
          alignItems: 'center',
          justifyContent: 'center',
          flex: 1
        }}
        contentContainerStyle={{
          // backgroundColor:'red'
        }}
        showsVerticalScrollIndicator={false}
      />
      <Button
        text="Next"
        isLoading={isLoading}
        onPress={() => {
          if (selectedItem?.id) {
            saveRelationship(selectedItem?.text)
          } else {
            Toast.show({
              text2: 'Please select a type!',
              type: 'info'
            })
          }
        }}
      />
    </AppWrapper>
  );
};

export default RelationshipScreen;
