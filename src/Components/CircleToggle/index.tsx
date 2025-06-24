import {Image, View, TouchableOpacity} from 'react-native';
import Row from '../Row';
import {useState} from 'react';
import {images} from '../../Assets/Images';
import styles from './styles';
import {heightPixel} from '../../Utils/helpers';

type CircleToggleProps = {};

const CircleToggle = ({}: CircleToggleProps) => {
  const [selected, setSelected] = useState(false);

  const handleToggle = () => {
    setSelected(prev => !prev);
  };

  return (
    <Row
      style={{justifyContent: 'space-between', marginBottom: heightPixel(6)}}>
      <Row style={{alignItems: 'center'}}>
        <TouchableOpacity onPress={handleToggle}>
          <View style={[styles.circle, selected && styles.checkedCircle]}>
            {selected && (
              <Image
                source={images.icons.correct}
                style={styles.checkmarkIcon}
                resizeMode="contain"
              />
            )}
          </View>
        </TouchableOpacity>
      </Row>
    </Row>
  );
};

export default CircleToggle;
