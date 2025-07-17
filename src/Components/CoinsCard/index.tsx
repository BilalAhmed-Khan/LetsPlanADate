import {Image, View} from 'react-native';
import {styles} from './styles';
import Row from '../Row';
import {images} from '../../Assets/Images';
import Text from '../Text';
import Button from '../Button';
import {heightPixel, vh, widthPixel} from '../../Utils/helpers';
import { navigate } from '../../Utils/navigation';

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
          onPress={()=>{
            navigate('AppNavigation', { screen: 'PaymentDetails' });
          }}
          rightIcon
          style={styles.buyButton}
          textStyle={styles.buyButtonText}
          size={13}
        />
      </Row>
    </View>
  );
};
export default CoinsCard;
