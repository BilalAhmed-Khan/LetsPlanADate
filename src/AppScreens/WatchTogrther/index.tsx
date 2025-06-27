import React, {useState} from 'react';
import {Image, TouchableOpacity, View, TextInput} from 'react-native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Header from '../../Components/Header';
import {images} from '../../Assets/Images';
import {styles} from './style';
import {widthPixel, heightPixel} from '../../Utils/helpers';
import Button from '../../Components/Button';
import {DialogBox} from '../../Components/Popups/DialogBox';
import {navigate} from '../../Utils/navigation';

const WatchTogether = () => {
  const [showWarning, setShowWarning] = useState(false);

  const handlePlayButtonPress = () => {
    navigate('YouTubeWebView');
  };

  return (
    <AppWrapper contentContainerStyle={{flexGrow: 1, paddingTop: '15%'}}>
      <View style={{}}>
        <Header heading="Watch together" weight="semibold" headingSize={20} />
      </View>

      <Image source={images.icons.man2} style={styles.videimages} />

      <TouchableOpacity onPress={handlePlayButtonPress}>
        <Image source={images.icons.white} style={styles.playw} />
      </TouchableOpacity>

      <Button
        onPress={() => setShowWarning(true)}
        text="Leave"
        style={{
          width: widthPixel(86),
          height: heightPixel(30),
          position: 'absolute',
          top: heightPixel(150),
          left: widthPixel(30),
        }}
        rightIcon
      />

      <View style={styles.footer}>
        <TouchableOpacity style={styles.plusButton}>
          <Image source={images.icons.plus} style={styles.icons} />
        </TouchableOpacity>
        <TextInput
          placeholder="Type Something..."
          style={styles.input}
          placeholderTextColor="#888"
        />
        <TouchableOpacity style={styles.sendButton}>
          <Image source={images.icons.send} style={styles.icons} />
        </TouchableOpacity>
      </View>

      <DialogBox
        visible={showWarning}
        onClose={() => setShowWarning(false)}
        status="warning"
        heading="leave"
        subheading="Do you want to leave?"
        button={[
          {
            text: 'Yes',
            onPress: () => setShowWarning(false),
          },
          {
            text: 'No',
            isLoading: false,
            onPress: () => {
              console.log('Action Confirmed');
              setShowWarning(false);
            },
          },
        ]}
      />
    </AppWrapper>
  );
};

export default WatchTogether;
