import Row from '../Row';
import Text from '../Text';
import {styles} from './styles';

interface HeaderProps {
  heading: string;
  subheading?: string;
  showRequired?: boolean;
  headingSize?: number;
  weight?: 'regular' | 'medium' | 'semibold' | 'bold';
  family?: 'JosefinSans' | 'PlusJakartaSans';
}

const Header = ({
  heading,
  subheading,
  showRequired = false,
  headingSize = 30,
  family = 'JosefinSans',
  weight = 'regular',
}: HeaderProps) => {
  return (
    <>
      <Row>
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
        <Text size={16} family="PlusJakartaSans" style={styles.subheading}>
          {subheading}
        </Text>
      ) : null}
    </>
  );
};

export default Header;
