import Row from '../Row';
import Text from '../Text';
import {styles} from './styles';

interface HeaderProps {
  heading: string;
  subheading: string;
  showRequired?: boolean; // Add this prop
}

const Header = ({heading, subheading, showRequired = false}: HeaderProps) => {
  return (
    <>
      <Row>
        <Text
          size={30}
          weight="regular"
          family="JosefinSans"
          style={styles.title}>
          {heading}
        </Text>
        {showRequired && (
          <Text
            family="JosefinSans"
            weight="regular"
            size={28}
            style={styles.required}>
            *
          </Text>
        )}
      </Row>
      <Text size={16} family="PlusJakartaSans" style={styles.subheading}>
        {subheading}
      </Text>
    </>
  );
};

export default Header;
