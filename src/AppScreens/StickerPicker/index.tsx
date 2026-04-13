import React, {FC, useEffect, useState, useCallback} from 'react';
import {
  ActivityIndicator,
  Image,
  TouchableOpacity,
  View,
  ScrollView,
  FlatList,
} from 'react-native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Text from '../../Components/Text';
import {heightPixel, widthPixel} from '../../Utils/helpers';
import {images} from '../../Assets/Images';
import {colors} from '../../Utils/color';
import {
  useGetMyVirtualGiftsQuery,
  useGetMyGreetingCardsQuery,
  useSendGiftMutation,
} from '../../Redux/Apis/User';
import {useSendMessageMutation} from '../../Redux/Apis/Chat';
import useAppSelector from '../../Hooks/useAppSelector';
import {selectUser} from '../../Redux/Slice/AuthSlice';
import chatSocket from '../../Services/socket';
import {DialogBox} from '../../Components/Popups/DialogBox';
import {useTranslation} from 'react-i18next';

const StickerPicker: FC<{navigation: any; route: any}> = ({route}) => {
  const {t} = useTranslation('common');
  const {chatId, name, image, user_id} = route.params || {};

  const currentUser = useAppSelector(selectUser) as any;
  const currentUserId = String(currentUser?.id ?? currentUser?.user_id ?? 0);

  const {
    data: myVirtualGiftsData,
    isLoading: isLoadingMyVirtual,
    isFetching: isFetchingMyVirtual,
    refetch: refetchMyVirtual,
  } = useGetMyVirtualGiftsQuery();

  const {
    data: myGreetingCardsData,
    isLoading: isLoadingMyGreeting,
    isFetching: isFetchingMyGreeting,
    refetch: refetchMyGreeting,
  } = useGetMyGreetingCardsQuery();

  const [giftInventory, setGiftInventory] = useState<any[]>([]);
  const [greetingInventory, setGreetingInventory] = useState<any[]>([]);
  const [sendSuccessVisible, setSendSuccessVisible] = useState(false);

  useEffect(() => {
    const virtualEntries = myVirtualGiftsData?.data ?? [];
    setGiftInventory(virtualEntries);
  }, [myVirtualGiftsData]);

  useEffect(() => {
    const greetingEntries = myGreetingCardsData?.data ?? [];
    setGreetingInventory(greetingEntries);
  }, [myGreetingCardsData]);

  useEffect(() => {
    // Refresh inventories when screen mounts
    refetchMyVirtual();
    refetchMyGreeting();
  }, [refetchMyVirtual, refetchMyGreeting]);

  const [sendMessage, {isLoading: isSending}] = useSendMessageMutation();
  const [sendGift] = useSendGiftMutation();

  const getGiftImageUri = useCallback((img: any): string => {
    if (typeof img === 'string' && img.trim() !== '') {
      return img;
    }
    if (
      img &&
      typeof img === 'object' &&
      typeof img.path === 'string' &&
      img.path.trim() !== ''
    ) {
      return img.path;
    }
    return '';
  }, []);

  const handleSendSticker = async (
    item: any,
    subtype: 'gift' | 'greeting_card',
  ) => {
    if (!chatId || !currentUserId) {
      return;
    }
    if (!user_id) {
      return;
    }
    if (!item?.id || !item?.gift) {
      return;
    }

    const giftId = item.gift?.id ?? item.gift_id;
    if (giftId == null || giftId === '') {
      console.error('[StickerPicker] Missing gift id for send');
      return;
    }

    const title =
      item.gift?.title ||
      (subtype === 'gift' ? 'Virtual Gift' : 'Greeting Card');
    const imageUri = getGiftImageUri(item.gift?.image);

    const payload = {
      type: 'gift_sticker',
      subtype,
      id: item.id,
      title,
      image: imageUri,
    };

    const messageText = JSON.stringify(payload);

    const form = new FormData();
    form.append('chat_id', String(chatId));
    form.append('message', messageText);

    try {
      await sendGift({
        gift_id: giftId,
        quantity: 1,
        user_id,
      }).unwrap();

      await sendMessage(form).unwrap();

      setSendSuccessVisible(true);

      if (chatSocket.isSocketConnected()) {
        chatSocket.sendMessage(
          messageText,
          String(chatId),
          currentUserId,
          undefined,
        );
      }

      // Optimistically update local inventories
      if (subtype === 'gift') {
        setGiftInventory(prev =>
          prev
            .map(g =>
              String(g.id) === String(item.id)
                ? {...g, quantity: (g.quantity || 1) - 1}
                : g,
            )
            .filter(g => (g.quantity || 0) > 0),
        );
      } else {
        setGreetingInventory(prev =>
          prev
            .map(g =>
              String(g.id) === String(item.id)
                ? {...g, quantity: (g.quantity || 1) - 1}
                : g,
            )
            .filter(g => (g.quantity || 0) > 0),
        );
      }
    } catch (error) {
      console.error('[StickerPicker] Failed to send sticker:', error);
    }
  };

  return (
    <AppWrapper
      scroll={false}
      contentContainerStyle={{
        flex: 1,
        width: '100%',
        paddingHorizontal: '5%',
        paddingTop: '2%',
        paddingBottom: heightPixel(24),
        alignItems: 'stretch',
      }}>
      <View style={{flex: 1, width: '100%'}}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: heightPixel(16)}}>
          {/* My Gifts */}
          <Text
            family="PlusJakartaSans"
            size={16}
            weight="semibold"
            style={{
              marginBottom: heightPixel(8),
              color: colors.darkBlack,
            }}>
            My Gifts
          </Text>
          {isLoadingMyVirtual || isFetchingMyVirtual ? (
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                paddingVertical: heightPixel(16),
              }}>
              <ActivityIndicator size="small" color={colors.orange} />
              <Text
                style={{marginTop: heightPixel(8)}}
                family="PlusJakartaSans"
                size={12}
                weight="medium">
                Loading your gifts...
              </Text>
            </View>
          ) : giftInventory.length === 0 ? (
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                paddingVertical: heightPixel(16),
              }}>
              <Text
                family="PlusJakartaSans"
                size={14}
                weight="medium"
                style={{
                  textAlign: 'center',
                  color: colors.darkBlack,
                  marginBottom: heightPixel(8),
                }}>
                You have no purchased gifts yet.
              </Text>
            </View>
          ) : (
            <FlatList
              data={giftInventory}
              keyExtractor={(item: any) => String(item.id)}
              numColumns={3}
              scrollEnabled={false}
              columnWrapperStyle={{
                justifyContent: 'space-between',
                marginBottom: heightPixel(12),
              }}
              contentContainerStyle={{
                paddingTop: heightPixel(4),
              }}
              renderItem={({item}: {item: any}) => (
                <TouchableOpacity
                  style={{
                    width: (widthPixel(340) - widthPixel(16)) / 3 - 4,
                    alignItems: 'center',
                  }}
                  onPress={() => handleSendSticker(item, 'gift')}>
                  <View
                    style={{
                      width: widthPixel(96),
                      height: widthPixel(96),
                      borderRadius: widthPixel(18),
                      overflow: 'hidden',
                      marginBottom: heightPixel(6),
                      backgroundColor: '#F5F5F5',
                    }}>
                    {getGiftImageUri(item.gift?.image) ? (
                      <Image
                        source={{uri: getGiftImageUri(item.gift?.image)}}
                        style={{
                          width: '100%',
                          height: '100%',
                          resizeMode: 'cover',
                        }}
                      />
                    ) : (
                      <View
                        style={{
                          flex: 1,
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}>
                        <Text
                          family="PlusJakartaSans"
                          size={10}
                          weight="medium"
                          style={{
                            color: colors.darkGray,
                            textAlign: 'center',
                          }}>
                          No image
                        </Text>
                      </View>
                    )}
                  </View>
                  <Text
                    family="PlusJakartaSans"
                    size={11}
                    weight="semibold"
                    numberOfLines={1}
                    style={{
                      maxWidth: widthPixel(96),
                      textAlign: 'center',
                    }}>
                    {item.gift?.title || 'Virtual Gift'}
                  </Text>
                  <Text
                    family="PlusJakartaSans"
                    size={10}
                    weight="medium"
                    style={{
                      color: colors.darkGray,
                      marginTop: heightPixel(2),
                    }}>
                    Qty: {item.quantity || 1}
                  </Text>
                </TouchableOpacity>
              )}
            />
          )}

          {/* Divider */}
          <View
            style={{
              height: 1,
              backgroundColor: '#E5E5E5',
              marginVertical: heightPixel(12),
            }}
          />

          {/* Greeting Cards */}
          <Text
            family="PlusJakartaSans"
            size={16}
            weight="semibold"
            style={{
              marginBottom: heightPixel(8),
              color: colors.darkBlack,
            }}>
            My Greeting Cards
          </Text>
          {isLoadingMyGreeting || isFetchingMyGreeting ? (
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                paddingVertical: heightPixel(16),
              }}>
              <ActivityIndicator size="small" color={colors.orange} />
              <Text
                style={{marginTop: heightPixel(8)}}
                family="PlusJakartaSans"
                size={12}
                weight="medium">
                Loading your greeting cards...
              </Text>
            </View>
          ) : greetingInventory.length === 0 ? (
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                paddingVertical: heightPixel(16),
              }}>
              <Text
                family="PlusJakartaSans"
                size={14}
                weight="medium"
                style={{
                  textAlign: 'center',
                  color: colors.darkBlack,
                  marginBottom: heightPixel(8),
                }}>
                You have no purchased greeting cards yet.
              </Text>
            </View>
          ) : (
            <FlatList
              data={greetingInventory}
              keyExtractor={(item: any) => String(item.id)}
              numColumns={3}
              scrollEnabled={false}
              columnWrapperStyle={{
                justifyContent: 'space-between',
                marginBottom: heightPixel(12),
              }}
              contentContainerStyle={{
                paddingTop: heightPixel(4),
              }}
              renderItem={({item}: {item: any}) => (
                <TouchableOpacity
                  style={{
                    width: (widthPixel(340) - widthPixel(16)) / 3 - 4,
                    alignItems: 'center',
                  }}
                  onPress={() => handleSendSticker(item, 'greeting_card')}>
                  <View
                    style={{
                      width: widthPixel(96),
                      height: widthPixel(96),
                      borderRadius: widthPixel(18),
                      overflow: 'hidden',
                      marginBottom: heightPixel(6),
                      backgroundColor: '#F5F5F5',
                    }}>
                    {getGiftImageUri(item.gift?.image) ? (
                      <Image
                        source={{uri: getGiftImageUri(item.gift?.image)}}
                        style={{
                          width: '100%',
                          height: '100%',
                          resizeMode: 'cover',
                        }}
                      />
                    ) : (
                      <View
                        style={{
                          flex: 1,
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}>
                        <Text
                          family="PlusJakartaSans"
                          size={10}
                          weight="medium"
                          style={{
                            color: colors.darkGray,
                            textAlign: 'center',
                          }}>
                          No image
                        </Text>
                      </View>
                    )}
                  </View>
                  <Text
                    family="PlusJakartaSans"
                    size={11}
                    weight="semibold"
                    numberOfLines={1}
                    style={{
                      maxWidth: widthPixel(96),
                      textAlign: 'center',
                    }}>
                    {item.gift?.title || 'Greeting Card'}
                  </Text>
                  <Text
                    family="PlusJakartaSans"
                    size={10}
                    weight="medium"
                    style={{
                      color: colors.darkGray,
                      marginTop: heightPixel(2),
                    }}>
                    Qty: {item.quantity || 1}
                  </Text>
                </TouchableOpacity>
              )}
            />
          )}
        </ScrollView>
      </View>

      {(isSending || isLoadingMyVirtual || isLoadingMyGreeting) && (
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.2)',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <ActivityIndicator size="large" color={colors.orange} />
        </View>
      )}

      <DialogBox
        visible={sendSuccessVisible}
        onClose={() => setSendSuccessVisible(false)}
        heading={t('stickerPicker.successHeading')}
        subheading={t('stickerPicker.successMessage')}
        status="correct"
        button={[
          {
            text: t('stickerPicker.ok'),
            onPress: () => setSendSuccessVisible(false),
            isLoading: false,
          },
        ]}
      />
    </AppWrapper>
  );
};

export default StickerPicker;


