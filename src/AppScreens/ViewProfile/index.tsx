import {FlatList, Image, TouchableOpacity, View} from 'react-native';
import {images} from '../../Assets/Images';
import Header from '../../Components/Header';
import ImageGallery from '../../Components/ImageGallery';
import Row from '../../Components/Row';
import Text from '../../Components/Text';
import VideoGallery from '../../Components/VideoGallery';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {heightPixel, vh, widthPixel} from '../../Utils/helpers';
import {styles} from './styles';
import ColorButton from '../../Components/ColorButtons';

const ViewProfile = () => {
  const image = [images.icons.dummy, images.icons.dummy, images.icons.dummy];
  const videoThumbnails = [
    images.icons.dummy,
    images.icons.dummy,
    images.icons.dummy,
  ];
  const profileQuestions = [
    {
      id: '1',
      title: 'Do you drink?',
      answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.',
    },
    {
      id: '2',
      title: 'Do you smoke cigarettes?',
      answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.',
    },
    {
      id: '3',
      title: 'Do you smoke weed?',

      answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.',
    },
    {
      id: '4',
      title: 'Do you have any exercise?',

      answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.',
    },
    {
      id: '5',
      title: 'Do you have any pets?',

      answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.',
    },
    {
      id: '6',
      title: 'What makes you,you?',

      answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.',
    },
    {
      id: '7',
      title: 'What’s your communication style?',

      answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.',
    },
    {
      id: '8',
      title: 'What\'s your highest education level?',

      answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.',
    },
    {
      id: '9',
      title: 'What’s your love language?',

      answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.',
    },
    {
      id: '10',
      title: 'What’s your zodiac sign?',

      answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.',
    },
    {
      id: '11',
      title: 'Do you have children?',

      answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.',
    },
    {
      id: '12',
      title: 'What’s your religion?',

      answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.',
    },
    {
      id: '13',
      title: 'What’s your occupation?',

      answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.',
    },
    {
      id: '14',
      title: 'Who do you want to plan a date with?',

      answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.',
    },
    {
      id: '15',
      title: 'What your political views?',

      answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.',
    },
    {
      id: '16',
      title: 'What’s your ethnicity?',

      answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.',
    },
    {
      id: '17',
      title: 'What Languages do you speak?',

      answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.',
    },
    {
      id: '18',
      title: 'What’s your relationship status?',

      answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.',
    },
    {
      id: '19',
      title: 'What’s your body type?',

      answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.',
    },
    {
      id: '20',
      title: 'What’s your relationship status?',

      answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.',
    },
    {
      id: '21',
      title: 'What’s your height?',

      answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.',
    },
    
    
  ];
  const renderQuestionItem = ({item}) => (
    <View
      style={{
        marginBottom: vh * 2,
        width: '100%',
        alignSelf: 'flex-start',
      }}>
      <Text
        family="PlusJakartaSans"
        weight='semibold'
        style={[styles.sectionHeader, {textAlign: 'left'}]}>
        {item.title}
      </Text>
      {item.answer ? (
        <Text family="PlusJakartaSans" style={styles.question}>
          {item.answer}
        </Text>
      ) : null}
    </View>
  );
  return (
    <AppWrapper
      scroll
 >
      
      <View style={styles.container}>
        <Image source={images.icons.dummy} style={styles.dummy} />
        <Row align="center" justify="flex-start" style={{width: '100%'}}>
          <Text size={24} family="PlusJakartaSans" style={styles.name}>
            Jenny Wilson, 22
          </Text>
          <Image source={images.icons.verified} style={styles.verified} />
        </Row>
        <Row
          align="center"
          justify="flex-start"
          style={{width: '100%', marginBottom: vh * 2}}>
          <Image source={images.icons.pin} style={styles.pin} />
          <Text family="PlusJakartaSans" size={14}>
            California USA
          </Text>
          <Text family="PlusJakartaSans" size={12}>
            (4 Kilometers away)
          </Text>
        </Row>
        <Text family="PlusJakartaSans" style={styles.sectionHeader}>
          About
        </Text>
        <Text family="PlusJakartaSans" style={styles.question}>
          Just moved back to Jakarta after living at Hongkong. For 13+ years,
          camas kau dek bek bek
        </Text>
        <Text family="PlusJakartaSans" style={styles.sectionHeader}>
          Explore Your Hobbies and Interests
        </Text>
        <Text family="PlusJakartaSans" style={styles.question}>
          Lorem ipsum dolor sit abet, convector adipescent alit.
        </Text>
        <View style={{alignSelf: 'flex-start'}}>
          <Header
            heading="Lets talk about lifestyle habits"
            family="JosefinSans"
            weight="regular"
            headingSize={20}
          />
        </View>
        <FlatList
          data={profileQuestions}
          keyExtractor={item => item.id}
          scrollEnabled={false}
          renderItem={renderQuestionItem}
        />
      </View>
      <View style={styles.divder}></View>
      <ImageGallery title="Images" source={image} showDeleteIcon={false} />
      <View style={styles.divder}></View>
      <VideoGallery
        title="Videos"
        source={videoThumbnails}
        onPlayPress={index => console.log('Play video at index:', index)}
      />
      <Text family="PlusJakartaSans" size={14} style={styles.title1}>
        Audio
      </Text>
      <Row>
        <View style={styles.buttoncontainer2}>
          <View style={styles.audioWrapper}>
            <TouchableOpacity>
              <View style={styles.circle}>
                <Image source={images.icons.play} style={styles.play} />
              </View>
            </TouchableOpacity>
            <Image source={images.icons.sound} style={styles.sound} />
          </View>
          <View style={styles.timestampRow}>
            <Text size={12} family="JosefinSans" weight="semibold">
              00:09
            </Text>
            <Text size={12} family="JosefinSans" weight="semibold">
              00:30
            </Text>
          </View>
        </View>
      </Row>

      <Row
        style={{
          marginRight: vh * 3,
          //   backgroundColor: 'green',
        }}>
        <ColorButton
          icon={{width: widthPixel(20), height: heightPixel(28)}}
          source={images.icons.red}
          container={{
            backgroundColor: 'white',
            borderWidth: 1,
            borderColor: 'red',
            marginLeft: vh * 5,
            marginBottom: vh * 4,
          }}
        />
        <ColorButton
          source={images.icons.star}
          container={{
            backgroundColor: '#413EC1',
            marginLeft: vh * 5,
            marginBottom: vh * 4,
          }}
          icon={{
            width: widthPixel(25),
            height: heightPixel(28),
            alignSelf: 'center',
          }}
        />
        <ColorButton
          source={images.icons.correct}
          container={{
            backgroundColor: '#3FD027',
            marginLeft: vh * 5,
            marginBottom: vh * 4,
          }}
          icon={{width: widthPixel(25), height: heightPixel(28)}}
        />
      </Row>
    </AppWrapper>
  );
};
export default ViewProfile;
