import {Image, TouchableOpacity, View} from 'react-native';
import {styles} from './styles';
import RadioButtonGroup from '../RadioButtonGroup';
import React, {useState} from 'react';
import {vw} from '../../Utils/helpers';
import CommonRadioButton from '../CommonRadioButton';
import { images } from '../../Assets/Images';

interface UploadCardProps {
  source: any;
  visible?: boolean;
}
const UploadCard = ({source, visible}: UploadCardProps) => {
  const [selected, setSelected] = useState<string>('');

  return (
    <View style={{marginHorizontal: vw}}>
      <View style={styles.container}>
        <TouchableOpacity style={{position: 'relative'}}>
          {visible && <Image source={images.icons.bluecross} style={styles.cross} />}
          <Image source={source} style={styles.image} />
        </TouchableOpacity>
      </View>
      <CommonRadioButton
        options={['Public', 'Private']}
        selected={selected}
        onSelect={value => setSelected(value)}
      />
    </View>
  );
};
export default UploadCard;
