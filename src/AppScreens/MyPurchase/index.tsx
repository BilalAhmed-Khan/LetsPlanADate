import {
  FlatList,
  Image,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Platform,
} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Dropdown from '../../Components/DropDown';
import {heightPixel, widthPixel} from '../../Utils/helpers';
import {useEffect, useState, useLayoutEffect} from 'react';
import {useTranslation} from 'react-i18next';
import TabButtons from '../../Components/FeatureButton';
import {images} from '../../Assets/Images';
import styles from './styles';
import StickerCard from '../../Components/StickerCard';
import {DialogBox} from '../../Components/Popups/DialogBox';
import {navigate} from '../../Utils/navigation';
import {
  useGetVirtualGiftsQuery,
  useGetGreetingCardsQuery,
  useGetMyVirtualGiftsQuery,
  useGetMyGreetingCardsQuery,
  useBuyGiftMutation,
} from '../../Redux/Apis/User';
import Text from '../../Components/Text';
import {colors} from '../../Utils/color';
import {GiftShopFilterSheet} from '../../Components/Popups/GiftShopFilterSheet';

interface DropdownItem {
  id: string | number;
  title: string;
  style: any;
}

interface GiftItem {
  id?: number;
  name?: string;
  title?: string;
  description?: string;
  coins?: number;
  cost?: number;
  quantity?: number;
  image?: string | {path?: string};
}

const MyPurchase = ({route, navigation}: {route: any; navigation: any}) => {
  const {t} = useTranslation('common');

  // Only show Gifts and Greeting Cards in the dropdown
  const Items: DropdownItem[] = [
    {id: 1, title: t('myPurchase.dropdown.gifts'), style: {}},
    {id: 2, title: t('myPurchase.dropdown.greetingCards'), style: {}},
  ];

  const [selectedthing, setselectedthing] = useState<DropdownItem | null>(
    Items[0],
  );
  const [activeTab, setActiveTab] = useState<string>('featured');
  const [searchText, setSearchText] = useState<string>('');
  const [isFilterLoading, setIsFilterLoading] = useState<boolean>(false);
  type DialogType = 'confirm' | 'success' | 'cancel-warning' | null;
  const [dialogState, setDialogState] = useState<DialogType>(null);
  const [selectedGiftId, setSelectedGiftId] = useState<number | null>(null);
  const [selectedQty, setSelectedQty] = useState<number>(1);
  const [buyGift, {isLoading: isBuying}] = useBuyGiftMutation();
  const [filterSheetVisible, setFilterSheetVisible] = useState(false);
  const [filters, setFilters] = useState<{
    priceRange: string;
    order: string;
  }>({
    priceRange: t('myPurchase.filters.priceLowToHigh'),
    order: t('myPurchase.filters.orderAToZ'),
  });

  // Centralized handler to perform the gift purchase API call
  const handleBuyGift = async () => {
    try {
      if (!selectedGiftId) return;
      const res: any = await buyGift({
        gift_id: selectedGiftId,
        quantity: selectedQty,
      });
      if (res?.error) {
        setDialogState('cancel-warning');
      } else {
        setDialogState('success');
      }
    } catch (e) {
      setDialogState('cancel-warning');
    }
  };

  // API hooks to fetch gifts
  const {
    data: giftsData,
    isLoading: isLoadingVirtual,
    isFetching: isFetchingVirtual,
    error: errorVirtual,
    refetch: refetchVirtual,
  } = useGetVirtualGiftsQuery();

  const {
    data: greetingCardsData,
    isLoading: isLoadingGreeting,
    isFetching: isFetchingGreeting,
    error: errorGreeting,
    refetch: refetchGreeting,
  } = useGetGreetingCardsQuery();

  const {
    data: myVirtualGiftsData,
    isLoading: isLoadingMyVirtual,
    isFetching: isFetchingMyVirtual,
    error: errorMyVirtual,
    refetch: refetchMyVirtual,
  } = useGetMyVirtualGiftsQuery();

  const {
    data: myGreetingCardsData,
    isLoading: isLoadingMyGreeting,
    isFetching: isFetchingMyGreeting,
    error: errorMyGreeting,
    refetch: refetchMyGreeting,
  } = useGetMyGreetingCardsQuery();

  // Always refetch latest "My" data whenever this screen gains focus
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      refetchMyGreeting();
      refetchMyVirtual();
    });

    return unsubscribe;
  }, [navigation, refetchMyGreeting, refetchMyVirtual]);

  const isGreetingSelected =
    selectedthing?.title === t('myPurchase.dropdown.greetingCards');

  // Whenever user navigates to the "My" tab (My Greeting Cards / My Gifts)
  // OR changes type while already on that tab, refetch both "my" APIs
  useEffect(() => {
    if (activeTab === 'all') {
      refetchMyGreeting();
      refetchMyVirtual();
    }
  }, [activeTab, isGreetingSelected, refetchMyGreeting, refetchMyVirtual]);

  useEffect(() => {
    if (route?.params && route?.params?.type) {
      const foundItem = Items.find(
        item =>
          item?.title?.toLowerCase() === route?.params?.type?.toLowerCase(),
      );
      if (foundItem) {
        setselectedthing(foundItem);
      }
    }
  }, [route]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          style={{
            height: heightPixel(44),
            width: heightPixel(44),
            borderRadius: heightPixel(22),
            alignItems: 'center',
            justifyContent: 'center',
            marginHorizontal: widthPixel(12),
            backgroundColor: colors.secondary,
            borderColor: colors.black,
            borderWidth: 1,
            marginRight: widthPixel(15),
          }}
          onPress={() => setFilterSheetVisible(true)}>
          <Image
            source={images.icons.filter}
            style={{
              width: heightPixel(24),
              height: heightPixel(24),
              resizeMode: 'contain',
            }}
          />
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  // Dynamic tab titles based on selected item
  const getTabTitles = () => {
    if (selectedthing?.title === t('myPurchase.dropdown.greetingCards')) {
      return {
        buy: t('myPurchase.tabs.buyGreetingCards'),
        my: t('myPurchase.tabs.myGreetingCards'),
      };
    }
    return {
      buy: t('myPurchase.tabs.buyGifts'),
      my: t('myPurchase.tabs.myGifts'),
    };
  };

  const tabTitles = getTabTitles();

  // Dynamic search placeholder based on selected item
  const getSearchPlaceholder = () => {
    if (selectedthing?.title === t('myPurchase.dropdown.greetingCards')) {
      return t('myPurchase.search.greetingCards');
    }
    return t('myPurchase.search.gifts');
  };

  // Dynamic data from API based on selected gift type
  const gifts = isGreetingSelected
    ? greetingCardsData?.data || []
    : giftsData?.data || [];

  const myGifts = isGreetingSelected
    ? myGreetingCardsData?.data || []
    : myVirtualGiftsData?.data || [];

  console.log('gifts', gifts);

  // Debug: Log the API response to understand the structure
  console.log('Virtual Gifts API Response:', giftsData);
  console.log('Greeting Cards API Response:', greetingCardsData);
  console.log('My Virtual Gifts API Response:', myVirtualGiftsData);
  console.log('My Greeting Cards API Response:', myGreetingCardsData);
  console.log('Gifts array:', gifts);

  console.log('My gifts', myGifts)

  // Helper function to safely get image source
  const getImageSource = (image: any) => {
    if (typeof image === 'string' && image.trim() !== '') {
      return {uri: image};
    }
    if (
      image &&
      typeof image === 'object' &&
      typeof image.path === 'string' &&
      image.path.trim() !== ''
    ) {
      return {uri: image.path};
    }
    return images.icons.coffee;
  };

  // Helper function to sort data based on filters
  const sortData = (data: any[]) => {
    const sorted = [...data];

    sorted.sort((a, b) => {
      const priceA = a.price || 0;
      const priceB = b.price || 0;

      // 1) Primary sort: price / coins
      if (filters.priceRange === t('myPurchase.filters.priceLowToHigh')) {
        if (priceA !== priceB) {
          return priceA - priceB;
        }
      } else if (filters.priceRange === t('myPurchase.filters.priceHighToLow')) {
        if (priceA !== priceB) {
          return priceB - priceA;
        }
      }

      // 2) Secondary sort: title/name, ONLY when prices are equal
      const titleA = (a.title || '').toLowerCase();
      const titleB = (b.title || '').toLowerCase();

      if (filters.order === t('myPurchase.filters.orderAToZ')) {
        return titleA.localeCompare(titleB);
      } else if (filters.order === t('myPurchase.filters.orderZToA')) {
        return titleB.localeCompare(titleA);
      }

      // If no order filter is applied, keep current relative order
      return 0;
    });

    return sorted;
  };

  // Transform API data to match component structure
  const buy_data_raw = gifts.map((gift: GiftItem, index: number) => ({
    id: gift.id || index + 1,
    imageSource: getImageSource(
      (gift as any).image?.path
        ? (gift as any).image.path
        : (gift as any).image,
    ),
    title: gift.name || gift.title || t('myPurchase.item.virtualGiftTitle'),
    description:
      gift.description ||
      t('myPurchase.item.virtualGiftDescription'),
    price: gift?.coins,
    quantity: gift.quantity || 1,
    showBuyButton: true,
    showQuantityBox: false,
    showQuantityControls: true,
  }));

  // Map "my virtual gifts" structure: each entry has { id, gift: { ... } }
  const my_data_raw = myGifts.map((entry: any, index: number) => ({
    id: entry?.id || index + 1,
    imageSource: getImageSource(entry?.gift?.image?.path ?? entry?.gift?.image),
    title: entry?.gift?.title || t('myPurchase.item.virtualGiftTitle'),
    description:
      entry?.gift?.description ||
      t('myPurchase.item.virtualGiftDescription'),
    price: entry?.gift?.coins,
    quantity: entry?.quantity || 1 ,
    showBuyButton: false,
    showQuantityBox: true,
    showQuantityControls: false,
  }));

  // Apply sorting to the data
  const buy_data = sortData(buy_data_raw);
  const my_data = sortData(my_data_raw);

  // Apply text filtering on top of sorting
  const normalizedSearch = searchText.trim().toLowerCase();
  const filtered_buy_data = normalizedSearch
    ? buy_data.filter(item =>
        (item.title || '').toLowerCase().includes(normalizedSearch),
      )
    : buy_data;

  const filtered_my_data = normalizedSearch
    ? my_data.filter(item =>
        (item.title || '').toLowerCase().includes(normalizedSearch),
      )
    : my_data;

    console.log("filtered my data", filtered_my_data)

  const handleApplyFilters = (newFilters: {
    priceRange: string;
    order: string;
  }) => {
    setFilters(newFilters);
  };

  const handleFilterActionStart = () => {
    setIsFilterLoading(true);
    setTimeout(() => {
      setIsFilterLoading(false);
    }, 1500);
  };

  return (
    <AppWrapper contentContainerStyle={{paddingTop: '2%'}}>
      <View
        style={{
          width: '100%',
          gap: heightPixel(20),
          marginBottom: heightPixel(20),
        }}>
        {activeTab === 'featured' && !isGreetingSelected && (
          <Text style={styles.giftStorePromoHeading}>
            {t('myPurchase.promo.giftStore')}
          </Text>
        )}

        <View style={{alignSelf: 'center'}}>
            <Dropdown
              items={Items}
              selectedItem={selectedthing}
              onItemSelect={item => setselectedthing(item)}
              placeholder={t('myPurchase.dropdown.placeholder')}
              style={{
                width: widthPixel(340),
                height: heightPixel(44),
                marginRight: widthPixel(23),
              }}
            />
        </View>

        <View style={{alignSelf: 'center', justifyContent: 'center'}}>
          <TabButtons
            tabs={[
              {key: 'featured', title: tabTitles.buy},
              {key: 'all', title: tabTitles.my},
            ]}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
        </View>

        <View style={styles.container}>
          <TextInput
            style={styles.input}
            placeholder={getSearchPlaceholder()}
            placeholderTextColor="#999"
            value={searchText}
            onChangeText={setSearchText}
          />
          <TouchableOpacity style={styles.iconWrapper}>
            <Image
              source={images.icons.search}
              style={styles.icon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      </View>

      {(activeTab === 'featured'
        ? isGreetingSelected
          ? isLoadingGreeting || isFetchingGreeting
          : isLoadingVirtual || isFetchingVirtual
        : isGreetingSelected
        ? isLoadingMyGreeting || isFetchingMyGreeting
        : isLoadingMyVirtual || isFetchingMyVirtual) ? (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            height: 400,
          }}>
          <ActivityIndicator size="large" color={colors.orange} />
          <Text style={{marginTop: 10}}>
            {t('myPurchase.list.loading')}
          </Text>
        </View>
      ) : (activeTab === 'featured'
          ? isGreetingSelected
            ? errorGreeting
            : errorVirtual
          : isGreetingSelected
          ? errorMyGreeting
          : errorMyVirtual) ? (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            height: 400,
          }}>
          <Text style={{color: 'red', textAlign: 'center'}}>
            {t('myPurchase.list.error')}
          </Text>
        </View>
      ) : (activeTab === 'featured'
          ? gifts.length === 0
          : myGifts.length === 0) ? (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            height: 400,
          }}>
          <Text
            family="PlusJakartaSans"
            size={18}
            weight="medium"
            style={{
              textAlign: 'center',
              color: colors.darkBlack,
              paddingHorizontal: 20,
            }}>
            {t('myPurchase.list.empty')}
          </Text>
        </View>
      ) : (
        <FlatList
          data={activeTab === 'featured' ? filtered_buy_data : filtered_my_data}
          keyExtractor={item => item.id.toString()}
          style={{width: '100%'}}
          contentContainerStyle={{paddingBottom: heightPixel(100)}}
          refreshing={
            activeTab === 'featured'
              ? isGreetingSelected
                ? !!(isLoadingGreeting || isFetchingGreeting)
                : !!(isLoadingVirtual || isFetchingVirtual)
              : isGreetingSelected
              ? !!(isLoadingMyGreeting || isFetchingMyGreeting)
              : !!(isLoadingMyVirtual || isFetchingMyVirtual)
          }
          onRefresh={() => {
            if (activeTab === 'featured') {
              // Refetch store data
              refetchVirtual();
              refetchGreeting();
            } else {
              // Refetch "my" tab visible data
              refetchMyVirtual();
              refetchMyGreeting();
            }

            // Additionally, always refetch both "my" APIs on every refresh,
            // regardless of the active tab, as requested.
            refetchMyVirtual();
            refetchMyGreeting();
          }}
          renderItem={({item}) => (
            <StickerCard
              imageSource={item.imageSource}
              title={item.title}
              description={item.description}
              price={item.price}
              quantity={item.quantity}
              showBuyButton={item.showBuyButton}
              showQuantityBox={item.showQuantityBox}
              showQuantityControls={item.showQuantityControls}
              onPress={qty => {
                setSelectedGiftId(item.id);
                setSelectedQty(qty || 1);
                setDialogState('confirm');
              }}
            />
          )}
        />
      )}
      {dialogState === 'confirm' && (
        <DialogBox
          visible={true}
          onClose={() => setDialogState(null)}
          heading={t('myPurchase.dialogs.confirm.heading')}
          subheading={t('myPurchase.dialogs.confirm.subheading')}
          status="warning"
          button={[
            {
              text: t('myPurchase.dialogs.confirm.yes'),
              onPress: handleBuyGift,
              isLoading: isBuying,
            },
            {
              text: t('myPurchase.dialogs.confirm.no'),
              onPress: () => setDialogState(null),
              isLoading: false,
            },
          ]}
        />
      )}

      {dialogState === 'success' && (
        <DialogBox
          visible={true}
          onClose={() => setDialogState(null)}
          heading={t('myPurchase.dialogs.success.heading')}
          subheading={t('myPurchase.dialogs.success.subheading')}
          status="correct"
          button={[
            {
              text: t('myPurchase.dialogs.success.close'),
              onPress: () => setDialogState(null),
              isLoading: false,
            },
          ]}
        />
      )}

      {dialogState === 'cancel-warning' && (
        <DialogBox
          visible={true}
          onClose={() => setDialogState(null)}
          heading={t('myPurchase.dialogs.insufficient.heading')}
          subheading={t('myPurchase.dialogs.insufficient.subheading')}
          status="warning"
          button={[
            {
              text: t('myPurchase.dialogs.insufficient.ok'),
              onPress: () => {
                setDialogState(null);
                navigate('DrawerNavigation', { screen: 'CoinStoreStack' });
              },
              isLoading: false,
            },
          ]}
        />
      )}

      <GiftShopFilterSheet
        visible={filterSheetVisible}
        onClose={() => setFilterSheetVisible(false)}
        onApply={handleApplyFilters}
        onActionStart={handleFilterActionStart}
      />

      {isFilterLoading && (
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0,0,0,0.2)',
          }}>
          <ActivityIndicator size="large" color={colors.orange} />
        </View>
      )}
    </AppWrapper>
  );
};

export default MyPurchase;
