import React, {useMemo} from 'react';
import {View} from 'react-native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {styles} from './styles';
import Text from '../../Components/Text';
import Row from '../../Components/Row';
import {useTranslation} from 'react-i18next';

const TermOfUse = () => {
  const {t} = useTranslation('auth');

  const terms = useMemo(
    () => [
      t('termsOfUse.term1'),
      t('termsOfUse.term2'),
      t('termsOfUse.term3'),
      t('termsOfUse.term4'),
      t('termsOfUse.term5'),
      t('termsOfUse.term6'),
      t('termsOfUse.term7'),
      t('termsOfUse.term8'),
      t('termsOfUse.term9'),
      t('termsOfUse.term10'),
      t('termsOfUse.term11'),
      t('termsOfUse.term12'),
      t('termsOfUse.term13'),
      t('termsOfUse.term14'),
      t('termsOfUse.term15'),
      t('termsOfUse.term16'),
      t('termsOfUse.term17'),
    ],
    [t],
  );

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
