import {Image, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import Row from '../Row';
import {images} from '../../Assets/Images';
import Text from '../Text';
import {
  ImageSourcePropType,
  ImageStyle,
  StyleProp,
  GestureResponderEvent,
} from 'react-native';

type PaymentCardProps = {
  source: ImageSourcePropType;
  mainstyle?: StyleProp<ImageStyle>;
  txt: string;
  onPress?: (event: GestureResponderEvent) => void;
};

const PaymentCard = ({source, mainstyle, txt, onPress}: PaymentCardProps) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Row
        style={{
          justifyContent: 'space-between',
          alignItems: 'center',
          flex: 1,
          paddingHorizontal: 12,
        }}>
        <Row style={{alignItems: 'center'}}>
          <Image source={source} style={mainstyle} />
          <Text
            family="JosefinSans"
            weight="semibold"
            size={16}
            style={styles.text}>
            {txt}
          </Text>
        </Row>

        <Image source={images.icons.doublearrow} style={styles.double} />
      </Row>
    </TouchableOpacity>
  );
};

export default PaymentCard;
