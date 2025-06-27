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
import {widthPixel} from '../../Utils/helpers';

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
        justify="space-between"
        align="center"
        style={{
          flex: 1,
          paddingHorizontal: widthPixel(12),
        }}>
        <Row align="center">
          {source ? (
            <Image source={source} style={[styles.image, mainstyle]} />
          ) : null}
          <Text
            family="JosefinSans"
            weight="semibold"
            size={16}
            style={[textStyle]}>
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
