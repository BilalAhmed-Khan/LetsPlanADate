import { BlurView } from '@react-native-community/blur';
import React, { FC, useState, useEffect } from 'react';
import { Image, Modal, Switch, TouchableOpacity, View, Platform } from 'react-native';
import { images } from '../../../Assets/Images';
import { IDialoxgBox, IFilterValueSelectionPopup } from '../../../Interfaces';
import { colors } from '../../../Utils/color';
import { heightPixel, vh, widthPixel } from '../../../Utils/helpers';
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

export const FilterValueSelectionPopup: FC<IFilterValueSelectionPopup> = ({
    visible,
    // button = [{ text: 'Ok', isLoading: false }],
    onClose,
    heading,
    subheading,
    status = 'correct',
    options,
    onSelect,
    initialValue,
}) => {

    const [notifications, setNotifications] = useState(false)
    const [selectedValues, setSelectedValues] = useState<string | string[] | null>(initialValue || null)

    // Update selectedValues when initialValue changes (when popup opens with new filter)
    useEffect(() => {
      setSelectedValues(initialValue || null);
    }, [initialValue, visible]);

    const handleDone = () => {
      if (onSelect) {
        onSelect(selectedValues);
      }
      onClose();
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            statusBarTranslucent
            presentationStyle="overFullScreen">
            {Platform.OS === 'ios' ? (
                <View
                    style={[
                        styles.absoluteStyle,
                        { backgroundColor: 'rgba(0,0,0,0.4)' },
                    ]}
                />
            ) : (
                <BlurView
                    style={styles.absoluteStyle}
                    blurType="light"
                    blurAmount={10}
                    reducedTransparencyFallbackColor="white"
                />
            )}
            <View style={styles.modalContainer}>
                <LinearGradient colors={['#FFF', '#C3E8FF']} style={styles.dialogContainer}>
                    <View style={styles.firstContainer}>
                        {heading && (
                            <View style={styles.textStyle}>
                                <Text
                                    size={26}
                                    weight="medium"
                                    family="JosefinSans">
                                    {heading}
                                </Text>
                            </View>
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
                            data={options || []}
                            title="Creative and Artistic Hobbies:"
                            id={options}
                            containerStyle={{
                                backgroundColor: 'transparent',
                                borderWidth: 0,
                                borderColor: 'transparent',
                                paddingHorizontal: 0,
                                paddingBottom: 0,
                            }}
                            length={options?.length}
                            multiSelect={heading?.includes('Communication Style') || heading?.includes('Hobbies And Interests') || heading?.includes('Hobbies and Interests')}
                            initialValue={initialValue}
                            onChange={(selected) => {
                                // Only update local state, don't call onSelect yet
                                setSelectedValues(selected);
                            }}
                        />

                        <View style={styles.lastContainer}>
                            <Switch
                                value={notifications}
                                onValueChange={() => setNotifications(prev => !prev)}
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
                        </View>
                    </View>

                    <View style={styles.buttonContainer}>
                        <Button
                            text="Done"
                            onPress={handleDone}
                            style={styles.doneButton}
                            rightIcon={false}
                        />
                    </View>


                </LinearGradient>
            </View>
        </Modal>
    );
};
