import {Image, View} from 'react-native';
import styles from './styles';
import Row from '../Row';
import Text from '../Text';
import {widthPixel} from '../../Utils/helpers';

interface PeopleComponentProps {
  source: any;
  text: string;
  day: string;
}

const PeopleComponent = ({source, text, day}: PeopleComponentProps) => {
  return (
    <View style={styles.container}>
      <Row
        style={{
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: widthPixel(12),
          width: '100%',
        }}>
        <Row style={{alignItems: 'center', flex: 1, marginRight: widthPixel(8)}}>
          <Image source={source} style={styles.icon} />
          <Text
            size={16}
            family="PlusJakartaSans"
            style={[styles.text, {flex: 1}]}
            lines={1}>
            {text}
          </Text>
        </Row>

        <Text
          size={10}
          family="PlusJakartaSans"
          style={styles.text2}>
          {day}
        </Text>
      </Row>
    </View>
  );
};

export default PeopleComponent;
