import {Image, TouchableOpacity, View} from 'react-native';
import {styles} from './styles';
import RadioButtonGroup from '../RadioButtonGroup';
import React, {useState} from 'react';
import {vw} from '../../Utils/helpers';
import CommonRadioButton from '../CommonRadioButton';

interface UploadCardProps {
  source: any;
}
const UploadCard = ({source}: UploadCardProps) => {
  const [selected, setSelected] = useState<string>('Public');

  return (
    <View style={{marginHorizontal: vw}}>
      <View style={styles.container}>
        <TouchableOpacity>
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
