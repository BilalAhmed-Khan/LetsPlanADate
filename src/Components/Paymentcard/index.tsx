import {
  Image,
  TouchableOpacity,
  View,
  ViewStyle,
  TextStyle,
  ImageStyle,
  StyleProp,
  GestureResponderEvent,
} from 'react-native';
import styles from './styles';
import Row from '../Row';
import {images} from '../../Assets/Images';
import Text from '../Text';

type PaymentCardProps = {
  source?: any;
  mainstyle?: StyleProp<ImageStyle>;
  txt: string;
  onPress?: (event: GestureResponderEvent) => void;
  container?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  iconStyle?: StyleProp<ImageStyle>;
};

const PaymentCard = ({
  source,
  mainstyle,
  txt,
  onPress,
  container,
  textStyle,
  iconStyle,
}: PaymentCardProps) => {
  return (
    <TouchableOpacity style={[styles.container, container]} onPress={onPress}>
      <Row
        style={{
          justifyContent: 'space-between',
          alignItems: 'center',
          flex: 1,
          paddingHorizontal: 12,
        }}>
        <Row style={{alignItems: 'center'}}>
          {source ? <Image source={source} style={mainstyle} /> : null}
          <Text
            family="JosefinSans"
            weight="semibold"
            size={16}
            style={[styles.text, textStyle]}>
            {txt}
          </Text>
        </Row>

        <Image
          source={images.icons.doublearrow}
          style={[styles.double, iconStyle]}
        />
      </Row>
    </TouchableOpacity>
  );
};

export default PaymentCard;
