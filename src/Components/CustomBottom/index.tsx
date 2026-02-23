import {View, TouchableOpacity, Image} from 'react-native';
import {styles} from './styles';
import {colors} from '../../Utils/color';
import {MaterialTopTabBarProps} from '@react-navigation/material-top-tabs';
import {images} from '../../Assets/Images';

const icons = {
  Home: images.icons.home,
  Chat: images.icons.chat,
  Profile: images.icons.profile,
  Settings: images.icons.setting,
};

// Map route names to icon keys (route names don't change with language)
const routeNameToIconKey: Record<string, keyof typeof icons> = {
  HomeStack: 'Home',
  ChatStack: 'Chat',
  ProfileStack: 'Profile',
  SettingsStack: 'Settings',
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
        // Use route name mapping first (language-independent), then fallback to other options
        const label: keyof typeof icons =
          routeNameToIconKey[route.name] ||
          (options.tabBarLabel !== undefined
            ? (options.tabBarLabel as keyof typeof icons)
            : options.title !== undefined
            ? (options.title as keyof typeof icons)
            : (route.name as keyof typeof icons));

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
                isFocused && {backgroundColor: colors.orange},
              ]}>
              <Image
                source={icons[label]}
                style={[
                  styles.iconStyle,
                  {tintColor: isFocused ? colors.secondary : colors.gray},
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
