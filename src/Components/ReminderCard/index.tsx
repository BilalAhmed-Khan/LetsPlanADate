import {Image, TouchableOpacity, View} from 'react-native';
import Text from '../Text';
import {styles} from './styles';
import Row from '../Row';
import {images} from '../../Assets/Images';
import {heightPixel, widthPixel} from '../../Utils/helpers';
import {useState} from 'react';

type ReminderCardProps = {
  title: string;
  subtext: string;
  rdate: string;
  time: string;
  read: boolean;
  onDelete?: () => void;
  onPress?: () => void;
};

const ReminderCard = ({
  title,
  subtext,
  rdate,
  time,
  read,
  onDelete,
  onPress,
}: ReminderCardProps) => {
  //   const [read, setread] = useState();
  return (
    <TouchableOpacity 
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}>
      <Text
        family="PlusJakartaSans"
        weight="semibold"
        size={16}
        style={styles.ReminderTitle}>
        {title}
      </Text>
      <View>
        <Row
           style={{
            width: '100%',
            alignItems: 'center',
          }}>
          <Text
            family="PlusJakartaSans"
            size={14}
            weight="regular"
            style={[styles.subtext, {flex: 1}]}>
            {subtext}
          </Text>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginRight: widthPixel(12),
            }}>
            {/* <TouchableOpacity 
              onPress={() => {
                onDelete?.();
              }}
              activeOpacity={0.7}>
              <Image source={images.icons.blackminus} style={styles.icon} />
            </TouchableOpacity> */}
            {/* {!read && (
              <TouchableOpacity>
                <Image source={images.icons.blackbell} style={styles.icon2} />
              </TouchableOpacity>
            )}
            {read && (
              <TouchableOpacity>
                <Image source={images.icons.orangebell} style={styles.icon2} />
              </TouchableOpacity>
            )} */}
          </View>
        </Row>
      </View>
      <View
        style={{
          flexDirection: 'row',
          marginLeft: widthPixel(12),
          //   backgroundColor: 'blue',
          marginBottom: heightPixel(7),
        }}>
        <Row>
          <Image source={images.icons.calendar} style={styles.icon3} />
          <Text family="PlusJakartaSans" weight="regular" size={12}>
            {rdate}
          </Text>
        </Row>
        <Row>
          <Image source={images.icons.clock} style={styles.icon3} />
          <Text family="PlusJakartaSans" weight="regular" size={12}>
            {time}
          </Text>
        </Row>
      </View>
    </TouchableOpacity>
  );
};
export default ReminderCard;
