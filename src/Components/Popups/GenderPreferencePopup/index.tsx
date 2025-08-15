import { BlurView } from '@react-native-community/blur';
import React, { FC, useState } from 'react';
import { Image, Modal, Switch, TouchableOpacity, View } from 'react-native';
import { images } from '../../../Assets/Images';
import { IDialoxgBox, IFilterValueSelectionPopup } from '../../../Interfaces';
import { colors } from '../../../Utils/color';
import { heightPixel, vh, vw, widthPixel } from '../../../Utils/helpers';
import Buttonmodal from '../../Buttonmodal';
import Row from '../../Row';
import Text from '../../Text';
import { styles } from './styles';
import LinearGradient from 'react-native-linear-gradient';
import { OptionSelection } from '../../LanguageSelection';
import { childrenOptions } from '../../../Utils/data';
import { OptionsSelectionFilter } from '../../OptionsSelectionFilter';
import AppleToggle from '../../AppleToggle';
import Button from '../../Button';
import { navigate } from '../../../Utils/navigation';

export const GenderPreferencePopup: FC<IFilterValueSelectionPopup> = ({
    visible,
    // button = [{ text: 'Ok', isLoading: false }],
    onClose,
    heading,
    subheading,
    status = 'correct',
    options,
}) => {

    const [notifications, setNotifications] = useState(false)


    return (
        <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
            <BlurView
                style={styles.absoluteStyle}
                blurType="light"
                blurAmount={10}
                reducedTransparencyFallbackColor="white"
            />
            <View style={styles.modalContainer}>
                <LinearGradient colors={['#FFF', '#C3E8FF']} style={styles.dialogContainer}>
                    <View style={styles.firstContainer}>
                        {heading && (
                            <Text
                                size={26}
                                weight="medium"
                                family="JosefinSans"
                                style={styles.textStyle}>
                                {heading}
                            </Text>
                        )}
                        <TouchableOpacity onPress={onClose} style={styles.crossContainer}>
                            <Image
                                source={images.icons.cross}
                                style={{ width: widthPixel(12), height: heightPixel(12) }}
                            />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.optionsContainer}>

                        <OptionsSelectionFilter
                            data={options}
                            title="Creative and Artistic Hobbies:"
                            id={options}
                            containerStyle={{
                                backgroundColor: 'transparent',
                                borderColor: 'transparent',
                                paddingHorizontal: 0,
                            }}
                            length={options?.length}
                            onChange={()=> console.log("fsddfs")}
                        />

                        <Button
                            text="Next"
                            onPress={() => {
                                 navigate('DistancePrefernce');
                            }}
                            style={{width: vw * 30}}
                        />


                        {/* <View style={styles.lastContainer}>

                            <Switch
                                value={notifications}
                                onValueChange={()=> setNotifications(prev => !prev)}
                                trackColor={{ false: '#E5E5EA', true: '#34C759' }} 
                                thumbColor={notifications ? '#ffffff' : '#ffffff'}
                                ios_backgroundColor="#E5E5EA" 
                                style={styles.switch}
                            />
                            <Text
                                size={12}
                                weight="regular"
                                family="JosefinSans"
                                style={styles.lasttextStyle}>
                                Show Other People If I Run Out
                            </Text>

                        </View> */}
                    </View>


                </LinearGradient>
            </View>
        </Modal>
    );
};
