import React, {FC, useState} from 'react';
import {
  Modal,
  TouchableOpacity,
  View,
  Image,
  Animated,
  Dimensions,
  StyleSheet,
} from 'react-native';
import {BlurView} from '@react-native-community/blur';
import LinearGradient from 'react-native-linear-gradient';
import {images} from '../../../Assets/Images';
import {colors} from '../../../Utils/color';
import {heightPixel, widthPixel, vh, vw} from '../../../Utils/helpers';
import Text from '../../Text';
import Dropdown from '../../DropDown';
import {styles} from './styles';

interface DropdownItem {
  id: string | number;
  title: string;
  style: any;
}

interface GiftShopFilterSheetProps {
  visible: boolean;
  onClose: () => void;
  onApply?: (filters: {priceRange: string; order: string}) => void;
  onActionStart?: () => void;
}

const priceRangeOptions: DropdownItem[] = [
  {id: 1, title: 'Low to high', style: {}},
  {id: 2, title: 'High to low', style: {}},
];

const orderOptions: DropdownItem[] = [
  {id: 1, title: 'A TO Z', style: {}},
  {id: 2, title: 'Z TO A', style: {}},
];

export const GiftShopFilterSheet: FC<GiftShopFilterSheetProps> = ({
  visible,
  onClose,
  onApply,
  onActionStart,
}) => {
  const [priceRange, setPriceRange] = useState<DropdownItem | null>(
    priceRangeOptions[0],
  );
  const [order, setOrder] = useState<DropdownItem | null>(orderOptions[0]);
  const [slideAnim] = useState(new Animated.Value(Dimensions.get('window').height));

  React.useEffect(() => {
    if (visible) {
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 65,
        friction: 11,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: Dimensions.get('window').height,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  const handleApply = () => {
    if (onActionStart) {
      onActionStart();
    }
    if (onApply && priceRange && order) {
      onApply({
        priceRange: priceRange.title,
        order: order.title,
      });
    }
    onClose();
  };

  const handleClear = () => {
    if (onActionStart) {
      onActionStart();
    }
    setPriceRange(priceRangeOptions[0]);
    setOrder(orderOptions[0]);
    if (onApply) {
      onApply({
        priceRange: priceRangeOptions[0].title,
        order: orderOptions[0].title,
      });
    }
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onClose}>
      <BlurView
        style={styles.absoluteStyle}
        blurType="dark"
        blurAmount={10}
        reducedTransparencyFallbackColor="rgba(0, 0, 0, 0.5)"
      />
      <View style={styles.overlay}>
        <TouchableOpacity
          style={StyleSheet.absoluteFill}
          activeOpacity={1}
          onPress={onClose}
        />
        <Animated.View
          style={[
            {
              transform: [{translateY: slideAnim}],
              width: '100%',
            },
          ]}
          onStartShouldSetResponder={() => true}>
          <LinearGradient
            colors={['#FFFFFF', '#C4E8FF']}
            start={{x: 0, y: 0}}
            end={{x: 0, y: 1}}
            style={styles.modalContainer}>
            <View style={styles.contentContainer}>
            {/* Header */}
            <View style={styles.header}>
              <TouchableOpacity
                style={styles.backButton}
                onPress={onClose}>
                <Image
                  source={images.icons.back2}
                  style={styles.backIcon}
                  tintColor={colors.black}
                />
              </TouchableOpacity>
              <Text
                size={18}
                weight="semibold"
                family="JosefinSans"
                style={styles.headerTitle}>
                Filter By
              </Text>
            </View>

            {/* Price Range Dropdown */}
            <View style={styles.filterSection}>
              <Text
                size={16}
                weight="medium"
                family="JosefinSans"
                style={styles.label}>
                Price Range :
              </Text>
              <View>
                <Dropdown
                  items={priceRangeOptions}
                  selectedItem={priceRange}
                  onItemSelect={setPriceRange}
                  placeholder="Select Price Range"
                  style={styles.dropdown}
                />
              </View>
            </View>

            {/* Order Dropdown */}
            <View style={styles.filterSection}>
              <Text
                size={16}
                weight="medium"
                family="JosefinSans"
                style={styles.label}>
                Order :
              </Text>
              <View>
                <Dropdown
                  items={orderOptions}
                  selectedItem={order}
                  onItemSelect={setOrder}
                  placeholder="Select Order"
                  style={styles.dropdown}
                />
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={styles.applyButton}
                onPress={handleApply}>
                <Text
                  size={16}
                  weight="semibold"
                  family="JosefinSans"
                  style={styles.applyButtonText}>
                  Apply
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.clearButton}
                onPress={handleClear}>
                <Text
                  size={16}
                  weight="semibold"
                  family="JosefinSans"
                  style={styles.clearButtonText}>
                  Clear
                </Text>
              </TouchableOpacity>
            </View>
          </View>
            </LinearGradient>
        </Animated.View>
      </View>
    </Modal>
  );
};

