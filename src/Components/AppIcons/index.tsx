import {Image, TouchableOpacity, View} from 'react-native';
import styles from './styles';

interface AppIconsProps {
  source: any;
  onPress?: () => void;
  image?: object;
}

const AppIcons = ({source, onPress, image}: AppIconsProps) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <View style={styles.container}>
        <Image 
          source={source} 
          style={[styles.image, image]} 
          resizeMode="contain"
        />
      </View>
    </TouchableOpacity>
  );
};
export default AppIcons;
