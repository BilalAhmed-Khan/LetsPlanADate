import {View} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {styles} from './styles';
import Text from '../../Components/Text';
import Row from '../../Components/Row';
import {heightPixel, widthPixel} from '../../Utils/helpers';
import AppIcons from '../../Components/AppIcons';
import {images} from '../../Assets/Images';

const TermOfUse = () => {
  const terms = [
    'Eligibility: You must be 18 or older, legally capable of entering a contract, and not previously banned.',
    'Account Registration: You agree to provide accurate information, keep your login secure, and notify us of breaches.',
    'User Conduct: You agree not to harass others, post inappropriate content, or misuse the service.',
    'User Content: You grant us a non-exclusive license to use your submitted content to operate the service.',
    'Privacy & Data: Use of the service constitutes agreement with our Privacy Policy.',
    'Safety: We are not responsible for user interactions on or off the platform.',
    'Payments: Subscriptions auto-renew unless canceled. All fees are non-refundable unless required by law.',
    "Intellectual Property: All platform content is owned by Let's Plan a Date.",
    'Prohibited Uses: No commercial promotion, scraping, hacking, or data harvesting.',
    'Third-Party Services: We are not responsible for content or privacy practices of linked services.',
    'Warranty Disclaimer: Service is provided "as is" without warranties.',
    'Limitation of Liability: We are not liable for indirect or consequential damages.',
    'Indemnification: You agree to indemnify us for claims arising from your use.',
    'Termination: We may terminate accounts at our discretion.',
    'Updates: Terms may be updated; continued use means acceptance.',
    'Governing Law: Governed by the laws of Delaware.',
    'Contact: support@letsplanadate.com',
  ];

  return (
    <AppWrapper contentContainerStyle={{paddingTop: '2%'}} scroll>
     
      <View style={styles.container}>
        {terms.map((term, index) => (
          <Row key={index} style={styles.bulletItem}>
            <Text style={styles.bulletPoint}>•</Text>
            <Text size={14} family="PlusJakartaSans" style={styles.bulletText}>
              {term}
            </Text>
          </Row>
        ))}
      
        {/* <Row style={{width: '100%'}} align="center" justify="center">
          <View style={styles.line1}></View>
          <Text style={{alignSelf: 'center', margin: widthPixel(7)}}>
            Follow Us Here
          </Text>
          <View style={styles.line2}></View>
        </Row> */}
        {/* <Row align="center" justify="center">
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
export default TermOfUse;
