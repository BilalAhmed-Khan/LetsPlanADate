import { FlatList, Image, TextInput, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Dropdown from '../../Components/DropDown';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import { useEffect, useState } from 'react';
import TabButtons from '../../Components/FeatureButton';
import { images } from '../../Assets/Images';
import styles from './styles';
import StickerCard from '../../Components/StickerCard';
import { DialogBox } from '../../Components/Popups/DialogBox';
import { navigate } from '../../Utils/navigation';
import { useGetVirtualGiftsQuery } from '../../Redux/Apis/User';
import Text from '../../Components/Text';
import { colors } from '../../Utils/color';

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
  price?: number;
  cost?: number;
  quantity?: number;
  image?: string;
}

const Items: DropdownItem[] = [
  { id: 1, title: 'Stickers', style: {} },
  { id: 2, title: 'Greeting Card', style: {} },
  { id: 3, title: 'Perfumes', style: {} },
];

const MyPurchase = ({ route }: { route: any }) => {
  const [selectedthing, setselectedthing] = useState<DropdownItem | null>(Items[0]);
  const [activeTab, setActiveTab] = useState<string>('featured');
  type DialogType = 'confirm' | 'success' | 'cancel-warning' | null;
  const [dialogState, setDialogState] = useState<DialogType>(null);

  // API hook to fetch virtual gifts
  const { data: giftsData, isLoading, error } = useGetVirtualGiftsQuery();

  useEffect(() => {
    if (route?.params && route?.params?.type) {
      const foundItem = Items.find(item => item?.title?.toLowerCase() === route?.params?.type?.toLowerCase());
      if (foundItem) {
        setselectedthing(foundItem);
      }
    }
  }, [route])


  // Dynamic data from API
  const gifts = giftsData?.data || [];
  
  // Debug: Log the API response to understand the structure
  console.log('Virtual Gifts API Response:', giftsData);
  console.log('Gifts array:', gifts);
  
  // Helper function to safely get image source
  const getImageSource = (image: any) => {
    if (typeof image === 'string' && image.trim() !== '') {
      return { uri: image };
    }
    return images.icons.coffee;
  };
  
  // Transform API data to match component structure
  const buy_data = gifts.map((gift: GiftItem, index: number) => ({
    id: gift.id || index + 1,
    imageSource: getImageSource(gift.image),
    title: gift.name || gift.title || 'Virtual Gift',
    description: gift.description || 'A wonderful virtual gift for your loved one.',
    price: gift.price || gift.cost || 100,
    quantity: gift.quantity || 1,
    showBuyButton: true,
    showQuantityBox: false,
    showQuantityControls: true,
  }));

  const my_data = gifts.map((gift: GiftItem, index: number) => ({
    id: gift.id || index + 1,
    imageSource: getImageSource(gift.image),
    title: gift.name || gift.title || 'Virtual Gift',
    description: gift.description || 'A wonderful virtual gift for your loved one.',
    price: gift.price || gift.cost || 100,
    quantity: gift.quantity || 1,
    showBuyButton: false,
    showQuantityBox: true,
    showQuantityControls: false,
  }));

  return (
    <AppWrapper contentContainerStyle={{ paddingTop: '2%' }}>
      <View style={{ width: "100%", gap: heightPixel(20), marginBottom: heightPixel(20) }}>
        <View style={{ alignSelf: 'center' }}>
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

        <View style={{ alignSelf: 'center' }}>
          <TabButtons
            tabs={[
              {
                key: 'featured',
                title:
                  selectedthing?.title === 'Greeting Card'
                    ? 'Buy Greeting Card' : selectedthing?.title === 'Perfumes' ? 'Buy Perfumes'
                      : 'Buy sticker',
              },
              {
                key: 'all',
                title:
                  selectedthing?.title === 'Greeting Card'
                    ? 'My Greeting Card' : selectedthing?.title === 'Perfumes' ? 'My Perfumes'
                      : 'My sticker',
              },
            ]}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
        </View>

        <View style={styles.container}>
          <TextInput
            style={styles.input}
            placeholder="Search Gift"
            placeholderTextColor="#999"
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

      {isLoading ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', height: 400 }}>
          <ActivityIndicator size="large" color={colors.orange} />
          <Text style={{ marginTop: 10 }}>Loading gifts...</Text>
        </View>
      ) : error ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', height: 400 }}>
          <Text style={{ color: 'red', textAlign: 'center' }}>
            Error loading gifts. Please try again.
          </Text>
        </View>
      ) : gifts.length === 0 ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', height: 400 }}>
          <Text 
            family="PlusJakartaSans" 
            size={18} 
            weight="medium"
            style={{ 
              textAlign: 'center', 
              color: colors.darkBlack,
              paddingHorizontal: 20
            }}>
            No gifts available
          </Text>
        </View>
      ) : (
        <FlatList
          data={activeTab === 'featured' ? buy_data : my_data}
          keyExtractor={item => item.id.toString()}
          style={{ width: "100%" }}
          contentContainerStyle={{ paddingBottom: heightPixel(100) }}
          renderItem={({ item }) => (
            <StickerCard
              imageSource={item.imageSource}
              title={item.title}
              description={item.description}
              price={item.price}
              quantity={item.quantity}
              showBuyButton={item.showBuyButton}
              showQuantityBox={item.showQuantityBox}
              showQuantityControls={item.showQuantityControls}
              onPress={() => setDialogState('confirm')}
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
              onPress: () => setDialogState('success'),
              isLoading: false,
            },
            {
              text: 'No',
              onPress: () => setDialogState('cancel-warning'),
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
              onPress: () => setDialogState(null),
              isLoading: false,
            },
          ]}
        />
      )}

      {dialogState === 'confirm' && (
        <DialogBox
          visible={true}
          onClose={() => setDialogState(null)}
          heading={`Buy ${selectedthing?.title ?? 'Item'}`}
          subheading={`Are you sure you want to buy this ${selectedthing?.title?.toLowerCase() ?? 'item'
            }?`}
          status="warning"
          button={[
            {
              text: 'Yes',
              onPress: () => setDialogState('success'),
              isLoading: false,
            },
            {
              text: 'No',
              onPress: () => setDialogState('cancel-warning'),
              isLoading: false,
            },
          ]}
        />
      )}

      {dialogState === 'success' && (
        <DialogBox
          visible={true}
          onClose={() => setDialogState(null)}
          heading="Successful"
          subheading={`The ${selectedthing?.title?.toLowerCase() ?? 'gift'
            } has been added to your list!`}
          status="correct"
          button={[
            {
              text: 'Ok',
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
          heading="Insufficient Coins"
          subheading={`You don't have enough coins to buy this ${selectedthing?.title?.toLowerCase() ?? 'item'
            }.`}
          status="warning"
          button={[
            {
              text: 'Okay',
              onPress: () => {
                setDialogState(null);
                navigate('AppNavigation', { screen: 'UpgradeSubscription' });
              },
              isLoading: false,
            },
          ]}
        />
      )}
    </AppWrapper>
  );
};

export default MyPurchase;
