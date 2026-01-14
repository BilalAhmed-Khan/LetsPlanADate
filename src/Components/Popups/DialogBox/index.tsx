import {BlurView} from '@react-native-community/blur';
import React, {FC} from 'react';
import {Image, Modal, TouchableOpacity, View} from 'react-native';
import {images} from '../../../Assets/Images';
import {IDialoxgBox} from '../../../Interfaces';
import {colors} from '../../../Utils/color';
import {heightPixel, vh, widthPixel} from '../../../Utils/helpers';
import Buttonmodal from '../../Buttonmodal';
import Row from '../../Row';
import Text from '../../Text';
import {styles} from './styles';
import LinearGradient from 'react-native-linear-gradient';

export const DialogBox: FC<IDialoxgBox> = ({
  visible,
  button = [{text: 'Ok', isLoading: false}],
  onClose,
  heading,
  subheading,
  status = 'correct',
  containerStyle,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent>
      <BlurView
        style={styles.absoluteStyle}
        blurType="light"
        blurAmount={10}
        reducedTransparencyFallbackColor="white"
      />
      <View style={styles.modalContainer}>
        <View style={styles.dialogBorder}>
          <LinearGradient
            colors={['#FFF', '#C3E8FF']}
            style={[styles.dialogContainer, containerStyle]}>
            <TouchableOpacity onPress={onClose} style={styles.crossContainer}>
              <Image
                source={images.icons.cross}
                style={{width: widthPixel(12), height: heightPixel(12)}}
              />
            </TouchableOpacity>
            <Image
              source={
                status == 'warning' ? images.main.warning : images.main.correct
              }
              style={[
                {width: vh * 12, height: vh * 12, alignSelf: 'center'},
                status == 'upload' && {tintColor: colors.primary},
              ]}
            />
            {heading && (
              <Text
                size={26}
                weight="medium"
                family="JosefinSans"
                style={styles.textStyle}>
                {heading}
              </Text>
            )}
            <Text
              family="PlusJakartaSans"
              weight="medium"
              size={15}
              style={[styles.textStyle, styles.sub_text]}>
              {subheading}
            </Text>
            <Row justify="space-evenly" align="center" style={{width: '85%'}}>
              {button.map((x, i) => {
                return (
                  <Buttonmodal
                    isLoading={x.isLoading}
                    onPress={x.onPress || onClose}
                    secondary={i == 1 && true}
                    key={i}
                    style={[
                      {
                        alignSelf: 'center',
                        marginVertical: 0,
                        width: '40%',
                        height: heightPixel(50),
                      },
                    ]}
                    text={x.text}
                  />
                );
              })}
            </Row>
          </LinearGradient>
        </View>
      </View>
    </Modal>
  );
};
