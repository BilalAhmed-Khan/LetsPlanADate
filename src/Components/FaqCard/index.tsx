import {Image, View} from 'react-native';
import {styles} from './styles';
import Text from '../Text';
import {images} from '../../Assets/Images';
import Row from '../Row';
import {widthPixel} from '../../Utils/helpers';

type FaqCardProps = {
  Question?: string;
  Ans?: string;
  source1?: any;
  source2?: any;
};

const FaqCard = ({Question, Ans, source1, source2}: FaqCardProps) => {
  return (
    <View style={styles.whiteconatiner}>
      <Text weight="semibold" style={styles.question}>
        Q:{Question}
      </Text>
      <Text size={13} family="PlusJakartaSans">
        Ans:{Ans}
      </Text>
      <Row justify="flex-start" align="flex-start" style={{width: '100%'}}>
        <>
          {source1 ? <Image source={source1} style={styles.image} /> : null}
          {source2 ? <Image source={source2} style={styles.image2} /> : null}
        </>
      </Row>
    </View>
  );
};
export default FaqCard;
