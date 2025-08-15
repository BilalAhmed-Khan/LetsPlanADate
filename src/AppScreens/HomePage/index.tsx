import React, { FC, useLayoutEffect, useState } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { images } from '../../Assets/Images';
import HomeCard from '../../Components/HomeCard';
import Row from '../../Components/Row';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { goBack, navigate } from '../../Utils/navigation';
import { styles } from './styles';
import { colors } from '../../Utils/color';
import { FiltersPopup } from '../../Components/Popups/FiltersPopup';

const Homepage: FC<{ navigation: any }> = ({ navigation }) => {

  const [filtersShow , setFiltersShow] = useState(false)

  useLayoutEffect(() => {
    navigation.setOptions({
      // headerLeft: () => {
      //   return (
      //     <TouchableOpacity style={styles.icon_box} onPress={toggleDrawer}>
      //       <Image
      //         style={styles.icon}
      //         tintColor={colors.secondary}
      //         source={images.icons.icon}
      //       />
      //     </TouchableOpacity>
      //   );
      // },
      headerRight: () => {
        return (
          <View style={{ flexDirection: 'row' }}>
            <TouchableOpacity
              style={[styles.right_icon_wrapper, styles.right_box]}
              onPress={() => navigate('Notifications')}>
              <Image
                source={images.icons.bell}
                style={styles.icon}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.right_icon_wrapper, styles.right_box]}
              onPress={() => setFiltersShow(true)}

            // onPress={() => navigate('Filter')}
            >
              <Image
                source={images.icons.filter}
                style={styles.icon}
              />
            </TouchableOpacity>
          </View>
        )
      }
    });
  }, [navigation]);


  return (
    <>
      <AppWrapper scroll>
        <Row align='center' style={styles.secondaryHeader}>
          <TouchableOpacity
            style={styles.backstyle}
            onPress={() => {
              goBack();
            }}>
            <Image source={images.icons.backbutton} style={styles.backbutton} />
          </TouchableOpacity>
          <Text
            family="JosefinSans"
            size={20}
            weight="semibold"
            style={styles.header}>
            Interact With Your Happiness
          </Text>
        </Row>
        <HomeCard source={images.icons.dummy}></HomeCard>
      </AppWrapper>

      <FiltersPopup
        visible={filtersShow}
        heading='Report User'
        status="warning"
        subheading="Are you sure you want to report James Harper?"
        onClose={() => setFiltersShow(false)}
        button={[
          {
            text: 'Yes',
            onPress: () => {
              setFiltersShow(false)
              // setTimeout(() => {
              //   setReasonBoxVisible(true);
              // }, 500)
            },
          },
          {
            text: 'No',
            onPress: () => setFiltersShow(false),
          },
        ]}
      />
    </>
  );
};
export default Homepage;
