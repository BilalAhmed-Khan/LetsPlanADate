import {Image, View} from 'react-native';
import {styles} from './styles';
import Text from '../Text';

interface RelationshipCardProps {
  source: any;
  containerBgColor?: string;
  text?: string;
  conatainerBorder?: string;
  pictureBorder?: string;
  imageBackColor?: string;
}

const RelationshipCard: React.FC<RelationshipCardProps> = ({
  source,
  containerBgColor,
  text,
  conatainerBorder,
  imageBackColor,
  pictureBorder,
}) => {
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: containerBgColor,
          borderColor: conatainerBorder,
        },
      ]}>
      <Image
        source={source}
        style={[
          styles.image,
          {
            backgroundColor: imageBackColor,
            borderColor: pictureBorder,
            borderWidth: 1,
          },
        ]}
      />
      <Text
        family="PlusJakartaSans"
        weight="medium"
        size={13}
        style={styles.text}>
        {text}
      </Text>
    </View>
  );
};

export default RelationshipCard;
