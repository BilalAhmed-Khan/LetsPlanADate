import React from 'react';
import { Modal, View, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
import Text from '../Text';
import { styles } from './styles';
import { images } from '../../Assets/Images';
import { colors } from '../../Utils/color';
import { vh, vw } from '../../Utils/helpers';

interface FiltersOptionProps {
    value: boolean;
    onPress?: () => void;
}

const FiltersOption: React.FC<FiltersOptionProps> = ({ value , onPress}) => (
    <View style={{marginTop: vh * 1 }}>

        <Text size={18} weight="regular">
            {value}
        </Text>

        <TouchableOpacity style={{
            borderColor: colors.borderCircle, borderWidth: 1, width: '100%',
            borderRadius: vw * 3, paddingHorizontal: vw * 3, paddingVertical: vh * 1.5,
            marginVertical: vh * 1.5, backgroundColor: 'white', flexDirection: 'row'
        }} onPress={onPress}>
            <Image source={images.icons.plus} style={{ width: vw * 6, height: vh * 3 }} />
            <Text weight="semibold" size={14} style={{ marginLeft: vw * 2 }}>
                Add this to filter
            </Text>

        </TouchableOpacity>

    </View>
);



export default FiltersOption; 