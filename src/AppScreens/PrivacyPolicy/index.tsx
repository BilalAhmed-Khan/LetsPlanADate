import React from 'react';
import {View} from 'react-native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Text from '../../Components/Text';
import {styles} from './styles';
import {useTranslation} from 'react-i18next';

const PrivacyPolicy = () => {
  const {t} = useTranslation('auth');

  return (
    <AppWrapper contentContainerStyle={{paddingTop: '2%'}} scroll>
      <View style={styles.container}>
        <Text family="PlusJakartaSans" size={16} style={styles.effectiveDate}>
          {t('privacyPolicy.effectiveDate')}
        </Text>

        <Text family="PlusJakartaSans" size={16} style={styles.sectionTitle}>
          {t('privacyPolicy.s1Title')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s1P1')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s1P2')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s1P3')}
        </Text>

        <Text family="PlusJakartaSans" size={16} style={styles.sectionTitle}>
          {t('privacyPolicy.s2Title')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s2Intro')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s2Personal')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s2Location')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s2Usage')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s2Device')}
        </Text>

        <Text family="PlusJakartaSans" size={14} style={styles.subsectionTitle}>
          {t('privacyPolicy.s2aTitle')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s2aIntro')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s2aFullName')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s2aEmail')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s2aPhone')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s2aDob')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s2aGender')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s2aPhotos')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s2aBio')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s2aLocation')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s2aPayment')}
        </Text>

        <Text family="PlusJakartaSans" size={14} style={styles.subsectionTitle}>
          {t('privacyPolicy.s2bTitle')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s2bIntro')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s2bDevice')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s2bIp')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s2bLog')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s2bCookies')}
        </Text>

        <Text family="PlusJakartaSans" size={14} style={styles.subsectionTitle}>
          {t('privacyPolicy.s2cTitle')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s2cP1')}
        </Text>

        <Text family="PlusJakartaSans" size={16} style={styles.sectionTitle}>
          {t('privacyPolicy.s3Title')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s3Intro')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s3Provide')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s3Connect')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s3Communicate')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s3Enforce')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s3Comply')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s3WeUse')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s3Create')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s3Personalize')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s3Enable')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s3Improve')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s3Prevent')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s3Support')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s3Send')}
        </Text>

        <Text family="PlusJakartaSans" size={16} style={styles.sectionTitle}>
          {t('privacyPolicy.s4Title')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s4Intro')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s4Users')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s4Providers')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s4Legal')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s4Business')}
        </Text>

        <Text family="PlusJakartaSans" size={16} style={styles.sectionTitle}>
          {t('privacyPolicy.s5Title')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s5Intro')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s5Access')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s5OptOut')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s5Restrict')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s5Disable')}
        </Text>

        <Text family="PlusJakartaSans" size={16} style={styles.sectionTitle}>
          {t('privacyPolicy.s6Title')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s6P1')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s6P2')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s6Encrypted')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s6Storage')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s6Audits')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s6Access')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s6Compliance')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s6Firewall')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s6Payment')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s6Minimization')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s6Tools')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s6Incident')}
        </Text>

        <Text family="PlusJakartaSans" size={16} style={styles.sectionTitle}>
          {t('privacyPolicy.s7Title')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s7P1')}
        </Text>

        <Text family="PlusJakartaSans" size={16} style={styles.sectionTitle}>
          {t('privacyPolicy.s8Title')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s8P1')}
        </Text>

        <Text family="PlusJakartaSans" size={16} style={styles.sectionTitle}>
          {t('privacyPolicy.s9Title')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s9P1')}
        </Text>

        <Text family="PlusJakartaSans" size={16} style={styles.sectionTitle}>
          {t('privacyPolicy.s10Title')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s10P1')}
        </Text>

        <Text family="PlusJakartaSans" size={16} style={styles.sectionTitle}>
          {t('privacyPolicy.s11Title')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.paragraph}>
          {t('privacyPolicy.s11Intro')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.contactEmail}>
          {t('privacyPolicy.contactEmail')}
        </Text>
      </View>
    </AppWrapper>
  );
};
export default PrivacyPolicy;
