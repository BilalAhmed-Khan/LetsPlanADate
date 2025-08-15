import { FlatList, Image, TextInput, TouchableOpacity, View } from 'react-native';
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
const Items: DropdownItem[] = [
  { id: 1, title: 'Stickers', style: {} },
  { id: 2, title: 'Greeting Card', style: {} },
  { id: 3, title: 'Perfumes', style: {} },
];

const MyPurchase = ({ route }) => {
  const [selectedthing, setselectedthing] = useState<DropdownItem | null>(Items[0]);
  const [activeTab, setActiveTab] = useState<string>('featured');
  type DialogType = 'confirm' | 'success' | 'cancel-warning' | null;
  const [dialogState, setDialogState] = useState<DialogType>(null);


  useEffect(() => {
    if (route?.params && route?.params?.type) {
      setselectedthing(Items.find(item => item?.title?.toLowerCase() === route?.params?.type?.toLowerCase()))
    }
  }, [route])


  const buy_data = [
    {
      id: 1,
      imageSource: images.icons.coffee,
      title: 'Cup Of Coffee',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
      price: 200,
      quantity: 22,
      showBuyButton: true,
      showQuantityBox: false,
      showQuantityControls: true,
    },
    {
      id: 2,
      imageSource: images.icons.coffee,
      title: 'Sticker 1',
      description: 'Cool decorative sticker for your collection.',
      price: 150,
      quantity: 1,
      showBuyButton: true,
      showQuantityBox: false,
      showQuantityControls: true,
    },
  ];

  const my_data = [
    {
      id: 1,
      imageSource: images.icons.coffee,
      title: 'Cup Of Coffee',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
      price: 200,
      quantity: 22,
      showBuyButton: false,
      showQuantityBox: true,
    },
    {
      id: 2,
      imageSource: images.icons.coffee,
      title: 'Sticker 1',
      description: 'Cool decorative sticker for your collection.',
      price: 150,
      quantity: 1,
      showBuyButton: false,
      showQuantityBox: true,
      showQuantityControls: false,
    },
  ];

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
