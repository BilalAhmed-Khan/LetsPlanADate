import React from 'react';
import {View} from 'react-native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {styles} from './styles';
import Text from '../../Components/Text';
import {useTranslation} from 'react-i18next';

const AboutUs = () => {
  const {t} = useTranslation('auth');

  return (
    <AppWrapper contentContainerStyle={{paddingTop: '2%'}} scroll>
      <View style={styles.container}>
        <Text size={18} family="PlusJakartaSans" style={styles.mainTitle}>
          {t('aboutUs.mainTitle')}
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          {t('aboutUs.p1')}
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          {t('aboutUs.p2')}
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          {t('aboutUs.p3')}
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          {t('aboutUs.p4')}
        </Text>

        <Text size={18} family="PlusJakartaSans" style={styles.sectionTitle}>
          {t('aboutUs.experienceTitle')}
        </Text>
        <Text size={16} family="PlusJakartaSans" style={styles.subsectionTitle}>
          {t('aboutUs.experienceSubtitle')}
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          {t('aboutUs.experienceP1')}
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          {t('aboutUs.experienceP2')}
        </Text>

        <Text size={18} family="PlusJakartaSans" style={styles.sectionTitle}>
          {t('aboutUs.differentTitle')}
        </Text>
        <Text size={16} family="PlusJakartaSans" style={styles.subsectionTitle}>
          {t('aboutUs.differentUserFriendly')}
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          {t('aboutUs.differentUserFriendlyP1')}
        </Text>
        <Text size={16} family="PlusJakartaSans" style={styles.subsectionTitle}>
          {t('aboutUs.differentCurated')}
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          {t('aboutUs.differentCuratedP1')}
        </Text>
        <Text size={16} family="PlusJakartaSans" style={styles.subsectionTitle}>
          {t('aboutUs.differentReal')}
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          {t('aboutUs.differentRealP1')}
        </Text>

        <Text size={18} family="PlusJakartaSans" style={styles.sectionTitle}>
          {t('aboutUs.missionTitle')}
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          {t('aboutUs.missionP1')}
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          {t('aboutUs.missionP2')}
        </Text>

        <Text size={18} family="PlusJakartaSans" style={styles.sectionTitle}>
          {t('aboutUs.readyTitle')}
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          {t('aboutUs.readyP1')}
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.paragraph}>
          {t('aboutUs.readyP2')}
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
