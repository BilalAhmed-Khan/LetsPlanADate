import Text from '../Text';
import {styles} from './styles';

interface HeaderProps {
  heading: string;
  subheading: string;
}

const Header = ({heading, subheading}: HeaderProps) => {
  return (
    <>
      <Text
        size={30}
        weight="regular"
        family="JosefinSans"
        style={styles.title}>
        {heading}
      </Text>
      <Text size={16} family="PlusJakartaSans" style={styles.subheading}>
        {subheading}
      </Text>
    </>
  );
};

export default Header;
