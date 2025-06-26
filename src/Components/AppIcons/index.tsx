import {Image, TouchableOpacity, View} from 'react-native';
import styles from './styles';

interface AppIconsProps {
  source: any;
  onPress?: () => void;
  image?: object;
}

const AppIcons = ({source, onPress, image}: AppIconsProps) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.container}>
        <Image source={source} style={[styles.image, image]} />
      </View>
    </TouchableOpacity>
  );
};
export default AppIcons;
