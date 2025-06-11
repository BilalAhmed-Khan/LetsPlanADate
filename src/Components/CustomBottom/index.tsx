import {View, TouchableOpacity, Image} from 'react-native';
import {styles} from './styles';
import {colors} from '../../Utils/color';
import {MaterialTopTabBarProps} from '@react-navigation/material-top-tabs';
import {images} from '../../Assets/Images';

const icons = {
  Home: images.icons.home,
  Chat: images.icons.setting,
  Subscription: images.icons.chat,
  Profile: images.icons.profile,
};

const CustomBottom = ({
  state,
  descriptors,
  navigation,
}: MaterialTopTabBarProps) => {
  return (
    <View style={styles.main_style}>
      {state.routes.map((route, index) => {
        const {options} = descriptors[route.key];
        const label: keyof typeof icons =
          options.tabBarLabel !== undefined
            ? (options.tabBarLabel as keyof typeof icons)
            : options.title !== undefined
            ? (options.title as keyof typeof icons)
            : (route.name as keyof typeof icons);

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <TouchableOpacity
            key={index}
            accessibilityRole="button"
            accessibilityState={isFocused ? {selected: true} : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            // testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.buttonStyle}>
            <View
              style={[
                styles.icon_box,
                isFocused && {backgroundColor: colors.primary},
              ]}>
              <Image
                source={icons[label]}
                style={[
                  styles.iconStyle,
                  {tintColor: isFocused ? colors.secondary : colors.primary},
                ]}
              />
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default CustomBottom;
