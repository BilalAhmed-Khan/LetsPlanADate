import React, { FC, useState, useEffect } from 'react';
import { Image, Modal, Switch, TouchableOpacity, View } from 'react-native';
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
  initialShowIfRanOut = false,
  withinParentModal = false,
}) => {
  const [showIfRanOut, setShowIfRanOut] = useState(initialShowIfRanOut);
  const [selectedValues, setSelectedValues] = useState<string | string[] | null>(
    initialValue || null,
  );

  // Update selectedValues when initialValue changes (when popup opens with new filter)
  useEffect(() => {
    setSelectedValues(initialValue || null);
  }, [initialValue, visible]);

  // Sync "show if ran out" toggle when popup opens with saved value
  useEffect(() => {
    if (visible) {
      setShowIfRanOut(initialShowIfRanOut);
    }
  }, [visible, initialShowIfRanOut]);

  const handleDone = () => {
    if (onSelect) {
      onSelect(selectedValues, showIfRanOut);
    }
    onClose();
  };

  if (!visible) {
    return null;
  }

  const content = (
    <View style={styles.absoluteStyle} pointerEvents="box-none">
      <View style={styles.modalContainer} pointerEvents="box-none">
        <View
          style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
          pointerEvents="box-none">
          <LinearGradient
            colors={['#FFF', '#C3E8FF']}
            style={styles.dialogContainer}
            pointerEvents="auto">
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
              <TouchableOpacity
                onPress={onClose}
                style={styles.crossContainer}>
                <Image
                  source={images.icons.cross}
                  style={{width: widthPixel(12), height: heightPixel(12)}}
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
                multiSelect={
                  heading?.includes('Communication Style') ||
                  heading?.includes('Hobbies And Interests') ||
                  heading?.includes('Hobbies and Interests') ||
                  heading?.includes('Love Language') ||
                  heading?.includes('Have Children')
                }
                initialValue={initialValue}
                onChange={selected => {
                  // Only update local state, don't call onSelect yet
                  setSelectedValues(selected);
                }}
              />

              <View style={styles.lastContainer}>
                <Switch
                  value={showIfRanOut}
                  onValueChange={() => setShowIfRanOut(prev => !prev)}
                  trackColor={{false: '#E5E5EA', true: '#34C759'}}
                  thumbColor={showIfRanOut ? '#ffffff' : '#ffffff'}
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
      </View>
    </View>
  );

  // When used inside another Modal (e.g. FiltersPopup on iOS),
  // render as an absolute-positioned overlay instead of a nested native Modal.
  if (withinParentModal) {
    return content;
  }

  // Default behaviour: standalone native Modal (used in places like EditProfile)
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      presentationStyle="overFullScreen">
      {content}
    </Modal>
  );
};
