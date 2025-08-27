import { FlatList, View } from 'react-native';
import { images } from '../../Assets/Images';
import Button from '../../Components/Button';
import PeopleComponent from '../../Components/PeopleComponent';
import Row from '../../Components/Row';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { heightPixel, widthPixel } from '../../Utils/helpers';

const DATA = [
  { id: '1', source: images.icons.dummy, text: 'Aria', day: '1 Day Ago' },
  { id: '2', source: images.icons.dummy, text: 'Liam', day: '2 Days Ago' },
  { id: '3', source: images.icons.dummy, text: 'Mia', day: '3 Days Ago' },
  { id: '4', source: images.icons.dummy, text: 'Noah', day: '4 Days Ago' },
  { id: '5', source: images.icons.dummy, text: 'Emma', day: '5 Days Ago' },
  { id: '6', source: images.icons.dummy, text: 'Olivia', day: '6 Days Ago' },
  { id: '7', source: images.icons.dummy, text: 'Ethan', day: '1 Week Ago' },
  { id: '8', source: images.icons.dummy, text: 'Ava', day: '1 Week Ago' },
  { id: '9', source: images.icons.dummy, text: 'Sophia', day: '8 Days Ago' },
  { id: '10', source: images.icons.dummy, text: 'James', day: '9 Days Ago' },
  { id: '11', source: images.icons.dummy, text: 'Isabella', day: '10 Days Ago' },
  { id: '12', source: images.icons.dummy, text: 'Lucas', day: '11 Days Ago' },
];

const SubscriptionFeature = () => {
  const renderItem = ({ item }) => (
    <PeopleComponent source={item.source} text={item.text} day={item.day} />
  );

  return (
    <AppWrapper scroll >
      <Row style={{ gap: widthPixel(8), marginTop: 0, marginBottom: heightPixel(16) }}>
        <Button
          text="Likes Me"
          onPress={() => { }}
          rightIcon
          style={{ width: widthPixel(110), height: heightPixel(38) }}
        />
        <Button
          text="My Likes"
          onPress={() => { }}
          rightIcon
          style={{ width: widthPixel(110), height: heightPixel(38) }}
        />
        <Button
          text="Viewed Me"
          onPress={() => { }}
          rightIcon
          style={{ width: widthPixel(110), height: heightPixel(38) }}
        />
      </Row>

      <FlatList
        data={DATA}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ gap: heightPixel(12) }}
        scrollEnabled={false}
      />
    </AppWrapper>
  );
};

export default SubscriptionFeature;
