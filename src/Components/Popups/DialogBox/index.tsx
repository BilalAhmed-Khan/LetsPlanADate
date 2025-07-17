import React, {FC, useState} from 'react';
import {Image, Modal, TouchableOpacity, View} from 'react-native';
import {styles} from './styles';
import {BlurView} from '@react-native-community/blur';
import {IDialoxgBox} from '../../../Interfaces';
import {images} from '../../../Assets/Images';
import {heightPixel, vh, widthPixel} from '../../../Utils/helpers';
import {colors} from '../../../Utils/color';
import Text from '../../Text';
import Row from '../../Row';
import Button from '../../Button';
import Buttonmodal from '../../Buttonmodal';

export const DialogBox: FC<IDialoxgBox> = ({
  visible,
  button = [{text: 'Ok', isLoading: false}],
  onClose,
  heading,
  subheading,
  status = 'correct',
}) => {
  return (
    <Modal visible={visible} transparent animationType="fade"statusBarTranslucent>
      <BlurView
        style={styles.absoluteStyle}
        blurType="light"
        blurAmount={10}
        reducedTransparencyFallbackColor="white"
      />
      <View style={styles.modalContainer}>
        <View style={styles.dialogContainer}>
          <TouchableOpacity onPress={onClose} style={styles.crossContainer}>
            <Image
              source={images.icons.cross}
              style={{width:widthPixel(12), height: heightPixel(12)}}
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
            weight="medium"
            size={15}
            style={[styles.textStyle, styles.sub_text]}>
            {subheading}
          </Text>
          <Row justify="space-evenly">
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
                      marginTop: 0,
                      width: button?.length == 1 ? '50%' : '40%',
                      height: heightPixel(50),
                    },
                  ]}
                  text={x.text}
                />
              );
            })}
          </Row>
        </View>
      </View>
    </Modal>
  );
};
