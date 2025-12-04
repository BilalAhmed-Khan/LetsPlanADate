import { Image, TouchableOpacity, View } from 'react-native';
import Row from '../Row';
import Text from '../Text';
import { styles } from './styles';
import React from 'react';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import { images } from '../../Assets/Images';
import SafeImage from '../SafeImage';
import { goBack as navigationGoBack } from '../../Utils/navigation';

interface HeaderProps {
  heading: string;
  subheading?: string;
  showRequired?: boolean;
  headingSize?: number;
  subheadingSize?: number;
  weight?: 'regular' | 'medium' | 'semibold' | 'bold';
  family?: 'JosefinSans' | 'PlusJakartaSans';
  substyle?: React.CSSProperties | object;
  backIcon?: boolean;
  goBack?: () => void | undefined;
}

const Header = ({
  heading,
  subheading,
  showRequired = false,
  headingSize = 30,
  family = 'JosefinSans',
  weight = 'regular',
  substyle,
  subheadingSize = 16,
  backIcon = false,
  goBack,
}: HeaderProps) => {
  return (
    <>
      <View style={{ width: '100%', marginLeft: widthPixel(3), marginTop: heightPixel(10) }}>
        {backIcon ? (
          <Row align="center" style={{ marginBottom: 0, marginVertical: 0 }}>
            <TouchableOpacity onPress={() => (goBack || navigationGoBack)()}>
              <SafeImage source={images.icons.back} style={styles.verifyIcon} />
            </TouchableOpacity>
            <View style={{ flex: 1 }}>
              <Text
                size={headingSize}
                weight={weight}
                family={family}
                style={[styles.title, { textAlign: 'center', alignSelf: 'center' }]}>
                {heading}
                {showRequired && (
                  <Text
                    family={family}
                    weight={weight}
                    size={28}
                    style={styles.required}>
                    *
                  </Text>
                )}
              </Text>
            </View>
            <View style={{ width: widthPixel(40), marginRight: widthPixel(12) }} />
          </Row>
        ) : (
          <View style={{ width: '100%' }}>
            <Text
              size={headingSize}
              weight={weight}
              family={family}
              style={styles.title}>
              {heading}
              {showRequired && (
                <Text
                  family={family}
                  weight={weight}
                  size={28}
                  style={styles.required}>
                  *
                </Text>
              )}
            </Text>
          </View>
        )}
        {subheading ? (
          <Text
            size={subheadingSize}
            family="PlusJakartaSans"
            style={[styles.subheading, substyle]}>
            {subheading}
          </Text>
        ) : null}
      </View>
    </>
  );
};

export default Header;
