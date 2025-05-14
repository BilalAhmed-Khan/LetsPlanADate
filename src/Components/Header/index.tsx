import Row from '../Row';
import Text from '../Text';
import {styles} from './styles';

interface HeaderProps {
  heading: string;
  subheading?: string;
  showRequired?: boolean;
  headingSize?: number;
}

const Header = ({
  heading,
  subheading,
  showRequired = false,
  headingSize = 30,
}: HeaderProps) => {
  return (
    <>
      <Row>
        <Text
          size={headingSize}
          weight="regular"
          family="JosefinSans"
          style={styles.title}>
          {heading}
          {showRequired && (
            <Text
              family="JosefinSans"
              weight="regular"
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
