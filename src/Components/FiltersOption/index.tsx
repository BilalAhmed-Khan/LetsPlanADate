import React from 'react';
import {View, TouchableOpacity, Image} from 'react-native';
import Text from '../Text';
import {images} from '../../Assets/Images';
import {colors} from '../../Utils/color';
import {vh, vw} from '../../Utils/helpers';

interface FiltersOptionProps {
  value: string;
  onPress?: () => void;
}

const FiltersOption: React.FC<FiltersOptionProps> = ({value, onPress}) => (
  <View style={{marginTop: vh * 1, marginLeft: vw * 3}}>
    <Text size={18} weight="regular">
      {value}
    </Text>

    <TouchableOpacity
      style={{
        borderColor: colors.borderCircle,
        borderWidth: 1,
        width: '90%',
        borderRadius: vw * 3,
        paddingHorizontal: vw * 3,
        paddingVertical: vh * 1.5,
        marginVertical: vh * 1.5,
        backgroundColor: 'white',
        flexDirection: 'row',
      }}
      onPress={onPress}>
      <Image
        source={images.icons.plus}
        style={{width: vw * 4, height: vh * 2, marginTop: vh * 0.3}}
      />
      <Text weight="semibold" size={14} style={{marginLeft: vw * 2}}>
        Add this to filter
      </Text>
    </TouchableOpacity>
  </View>
);

export default FiltersOption;
