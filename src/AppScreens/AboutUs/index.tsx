import {View} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {styles} from './styles';
import Text from '../../Components/Text';
import Row from '../../Components/Row';
import {heightPixel, widthPixel} from '../../Utils/helpers';
import AppIcons from '../../Components/AppIcons';
import {images} from '../../Assets/Images';

const AboutUs = () => {
  return (
    <AppWrapper contentContainerStyle={{paddingTop: '2%'}} scroll>
     
      <View style={styles.container}>
        <Text size={18} family="PlusJakartaSans" style={styles.mainTitle}>
          About Us
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          At Let's Plan a Date, we believe that meaningful connections start
          with authenticity. Our mission is to redefine modern dating by
          creating a platform where real people can find real relationships—whether
          that's love, friendship, or something in between.
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          We set out to break away from the superficial swiping culture and
          focus on deeper, more genuine interactions. Through cutting-edge
          technology, smart matching algorithms, and a user-first experience, we
          make it easier than ever to meet people who truly align with your
          values, interests, and lifestyle.
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          Our commitment to safety, inclusivity, and innovation ensures that
          every member of our community feels valued and respected. Whether
          you're looking for a soulmate or just someone to share your adventures
          with, Let's Plan a Date is here to make every connection count.
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          Join us and experience dating reimagined.
        </Text>

        <Text size={18} family="PlusJakartaSans" style={styles.sectionTitle}>
          The Experience
        </Text>
        <Text size={16} family="PlusJakartaSans" style={styles.subsectionTitle}>
          More Than Just a Dating App — We're a Full Experience
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          At Let's Plan a Date, we believe that dating should feel less like a
          game and more like a journey—your journey. Whether you're looking for
          love, a meaningful connection, or simply someone who truly gets you,
          we're here to help you find it with comfort, confidence, and clarity.
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          We're not just another dating app. We're your relationship companion,
          your matchmaking assistant, and your connection concierge—all in one
          beautifully designed, easy-to-use platform.
        </Text>

        <Text size={18} family="PlusJakartaSans" style={styles.sectionTitle}>
          What Makes Us Different?
        </Text>
        <Text size={16} family="PlusJakartaSans" style={styles.subsectionTitle}>
          User-Friendly by Design
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          We've built Let's Plan a Date from the ground up with you in mind.
          Our sleek, intuitive interface means less confusion and more
          connection. No complicated features. No frustrating setups. Just a
          smooth, stress-free experience that lets you focus on what matters:
          meeting great people.
        </Text>
        <Text size={16} family="PlusJakartaSans" style={styles.subsectionTitle}>
          Curated Matches, Not Endless Swiping
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          Our smart, values-based matching system goes beyond surface-level
          interests. We use preferences, lifestyle insights, and meaningful
          compatibility to introduce you to people you're more likely to connect
          with—genuinely.
        </Text>
        <Text size={16} family="PlusJakartaSans" style={styles.subsectionTitle}>
          Real Connections, Real People
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          We're a community, not a numbers game. Every profile is reviewed. Every
          interaction is designed to spark thoughtful conversation. We encourage
          authenticity and kindness—because that's what leads to real
          relationships.
        </Text>

        <Text size={18} family="PlusJakartaSans" style={styles.sectionTitle}>
          Our Mission
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          We're on a mission to make dating feel good again—honest, simple, and
          built around you. We want every user to feel seen, heard, and valued,
          and to have a great experience from their very first tap.
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          Because when you feel comfortable and confident, you're more likely to
          find what you're looking for—whether that's a new adventure, a new
          friend, or the love of your life.
        </Text>

        <Text size={18} family="PlusJakartaSans" style={styles.sectionTitle}>
          Ready to Start Your Journey?
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          Your next connection might just be one message away.
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          Join Let's Plan a Date today and discover what it feels like to date
          in a space that puts people first.
        </Text>
        {/* <Row style={{width: '100%'}} align="center" justify="center">
          <View style={styles.line1}></View>
          <Text style={{alignSelf: 'center', margin: widthPixel(7)}}>
            Follow Us Here
          </Text>
          <View style={styles.line2}></View>
        </Row>
        <Row align="center" justify="center">
          <AppIcons source={images.icons.facebook} />
          <AppIcons
            source={images.icons.x}
            image={{width: widthPixel(20.5), height: heightPixel(21)}}
          />
          <AppIcons
            source={images.icons.instagram}
            image={{width: widthPixel(26), height: heightPixel(26)}}
          />
          <AppIcons
            source={images.icons.indeed}
            image={{width: widthPixel(24), height: heightPixel(24)}}
          />
        </Row> */}
      </View>
    </AppWrapper>
  );
};
export default AboutUs;
