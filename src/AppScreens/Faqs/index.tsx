import {FlatList, View} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import FaqCard from '../../Components/FaqCard';
import {images} from '../../Assets/Images';
const data = [
  {
    id: 1,
    Ans: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod .',
    Question: ' Lorem ipsum dolor sit amet?',
    Source1: images.icons.deer,
    Source2: images.icons.deer,
  },
  {
    id: 2,
    Ans: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod .',
    Question: ' Lorem ipsum dolor sit amet?',
    Source1: images.icons.deer,
    Source2: images.icons.deer,
  },
  {
    id: 3,
    Ans: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod .',
    Question: ' Lorem ipsum dolor sit amet?',
  },
  {
    id: 4,
    Ans: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod .',
    Question: ' Lorem ipsum dolor sit amet?',
  },
];
const Faqs = () => {
  return (
    <AppWrapper contentContainerStyle={{paddingTop: '15%'}}>
      <View>
        <Header heading="FAQ's" headingSize={20} weight="semibold" />
      </View>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={data}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <FaqCard
            Ans={item.Ans}
            Question={item.Question}
            source1={item.Source1}
            source2={item.Source2}
          />
        )}
      />
    </AppWrapper>
  );
};
export default Faqs;
