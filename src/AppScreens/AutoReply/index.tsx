import {View} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import InputField from '../../Components/InputField';
import {colors} from '../../Utils/color';
import {heightPixel, vh, widthPixel} from '../../Utils/helpers';
import Text from '../../Components/Text';
import {ToggleButton} from '../../Components/ToggleButton';
import CircleToggle from '../../Components/CircleToggle';
import Row from '../../Components/Row';
import {styles} from './styles';
import Button from '../../Components/Button';
import {DialogBox} from '../../Components/Popups/DialogBox';
import React, {useState} from 'react';

const AutoReply = () => {
  const [isDialogVisible, setDialogVisible] = useState(false);
  const handleApply = () => {
    setDialogVisible(true);
  };
  return (
    <AppWrapper contentContainerStyle={{paddingTop: '15%'}} scroll>
      <View>
        <Header heading="Auto Reply" headingSize={20} family="JosefinSans" />
      </View>
      <InputField
        returnKeyType="next"
        name="reply"
        label="Create your own reply :"
        placeholder="Write here"
        placeholderTextColor={colors.darkBlue}
        multiline
        textInputContainerStyle={{
          height: heightPixel(105),
          width: widthPixel(273),
          borderRadius: vh * 3,
        }}
      />
      <View style={{alignSelf: 'flex-start', marginRight: widthPixel(2)}}>
        <Text size={22} style={{textAlign: 'left', marginTop: heightPixel(30)}}>
          Choose Auto reply:
        </Text>

        <Row>
          <CircleToggle />
          <View style={styles.whitecontainer}>
            <Text size={11} style={styles.border} weight="semibold">
              Hi! Thanks for accepting my request.
            </Text>
          </View>
        </Row>

        <Row>
          <CircleToggle />
          <View style={styles.whitecontainer}>
            <Text size={11} style={styles.border} weight="semibold">
              Hello! I look forward to connecting with you.
            </Text>
          </View>
        </Row>

        <Row>
          <CircleToggle />
          <View style={styles.whitecontainer}>
            <Text size={11} style={styles.border} weight="semibold">
              Thank you! Let’s chat soon.
            </Text>
          </View>
        </Row>
        <Button
          text="Save"
          style={{width: widthPixel(343), height: heightPixel(56)}}
          onPress={() => {
            handleApply();
          }}
        />
      </View>

      <DialogBox
        visible={isDialogVisible}
        onClose={() => setDialogVisible(false)}
        heading="Success"
        subheading="Account Registered successfully!!"
        status="correct"
      />
    </AppWrapper>
  );
};
export default AutoReply;
