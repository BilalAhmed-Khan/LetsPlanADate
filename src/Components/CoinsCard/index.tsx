import {Image, View} from 'react-native';
import {styles} from './styles';
import Row from '../Row';
import {images} from '../../Assets/Images';
import Text from '../Text';
import Button from '../Button';
import {heightPixel, vh, widthPixel} from '../../Utils/helpers';

type CoinsCardProps = {
  text: string;
  buttontext: string;
  onPress: () => void;
};

const CoinsCard = ({text, buttontext, onPress}: CoinsCardProps) => {
  return (
    <View style={styles.container}>
      <Row style={{alignItems: 'center'}}>
        <Image source={images.icons.coins} style={styles.image} />
        <Text size={16} family="JosefinSans" weight="bold" style={styles.text}>
          {text}
        </Text>
        <Button
          text={buttontext}
          onPress={() => {}}
          rightIcon
          style={{
            width: widthPixel(100),
            height: heightPixel(35),
            marginLeft: 'auto',
            marginRight: vh,
          }}
          size={13}
        />
      </Row>
    </View>
  );
};
export default CoinsCard;
