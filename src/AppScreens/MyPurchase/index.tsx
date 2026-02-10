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

const Items: DropdownItem[] = [
  {id: 1, title: 'Gifts', style: {}},
  {id: 2, title: 'Greeting Card', style: {}},
  {id: 3, title: 'Perfumes', style: {}},
];

const MyPurchase = ({route, navigation}: {route: any; navigation: any}) => {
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
    priceRange: 'Low to high',
    order: 'A TO Z',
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

  const isGreetingSelected = selectedthing?.title === 'Greeting Card';

  // Dynamic tab titles based on selected item
  const getTabTitles = () => {
    if (selectedthing?.title === 'Greeting Card') {
      return {
        buy: 'Buy Greeting Cards',
        my: 'My Greeting Cards',
      };
    }
    if (selectedthing?.title === 'Perfumes') {
      return {
        buy: 'Buy Perfumes',
        my: 'My Perfumes',
      };
    }
    return {
      buy: 'Buy gifts',
      my: 'My gifts',
    };
  };

  const tabTitles = getTabTitles();

  // Dynamic search placeholder based on selected item
  const getSearchPlaceholder = () => {
    if (selectedthing?.title === 'Greeting Card') {
      return 'Search Greeting Card';
    }
    if (selectedthing?.title === 'Perfumes') {
      return 'Search Perfume';
    }
    return 'Search Gift';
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
    let sorted = [...data];

    // Sort by price
    if (filters.priceRange === 'Low to high') {
      sorted.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (filters.priceRange === 'High to low') {
      sorted.sort((a, b) => (b.price || 0) - (a.price || 0));
    }

    // Sort by title/name (A to Z or Z to A)
    if (filters.order === 'A TO Z') {
      sorted.sort((a, b) => {
        const titleA = (a.title || '').toLowerCase();
        const titleB = (b.title || '').toLowerCase();
        return titleA.localeCompare(titleB);
      });
    } else if (filters.order === 'Z TO A') {
      sorted.sort((a, b) => {
        const titleA = (a.title || '').toLowerCase();
        const titleB = (b.title || '').toLowerCase();
        return titleB.localeCompare(titleA);
      });
    }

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
    title: gift.name || gift.title || 'Virtual Gift',
    description:
      gift.description || 'A wonderful virtual gift for your loved one.',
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
    title: entry?.gift?.title || 'Virtual Gift',
    description:
      entry?.gift?.description ||
      'A wonderful virtual gift for your loved one.',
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
        <View style={{alignSelf: 'center'}}>
          <Dropdown
            items={Items}
            selectedItem={selectedthing}
            onItemSelect={item => setselectedthing(item)}
            placeholder="Select Gift"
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
          <Text style={{marginTop: 10}}>Loading gifts...</Text>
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
            Error loading gifts. Please try again.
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
            No gifts available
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
          heading="Buy Card"
          subheading="Are you sure you want to buy this card?"
          status="warning"
          button={[
            {
              text: 'Yes',
              onPress: handleBuyGift,
              isLoading: isBuying,
            },
            {
              text: 'No',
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
          heading="Purchase Successful"
          subheading="The gift has been added to your list!"
          status="correct"
          button={[
            {
              text: 'Close',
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
          heading="Insufficent Coins"
          subheading="You don't have enough coins to buy this sticker"
          status="warning"
          button={[
            {
              text: 'Okay',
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
