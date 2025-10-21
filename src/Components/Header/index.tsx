import { Image, View } from 'react-native';
import Row from '../Row';
import Text from '../Text';
import { styles } from './styles';
import React from 'react';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import { images } from '../../Assets/Images';

interface HeaderProps {
  heading: string;
  subheading?: string;
  showRequired?: boolean;
  headingSize?: number;
  subheadingSize?: number;
  weight?: 'regular' | 'medium' | 'semibold' | 'bold';
  family?: 'JosefinSans' | 'PlusJakartaSans';
  substyle?: React.CSSProperties | object;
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
}: HeaderProps) => {
  return (
    <>
      <View style={{ width: '100%' }}>
        <Row align="flex-start">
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
        </Row>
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
