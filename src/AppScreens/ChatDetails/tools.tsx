import React from 'react';
import {MessageText, Composer, Bubble} from 'react-native-gifted-chat';
import type {IMessage} from 'react-native-gifted-chat';
import {Image, Platform, TouchableOpacity, View} from 'react-native';
import {heightPixel, vh, vw, widthPixel} from '../../Utils/helpers';
import {colors} from '../../Utils/color';
import {images} from '../../Assets/Images';
import Text from '../../Components/Text';

export const renderInputToolbar = (
  props: any,
  text: string,
  setText: (text: string) => void,
  onSend: (messages: IMessage[]) => void,
  currentUserId?: string | number,
  currentUserName?: string,
) => {
  return (
    // <KeyboardAvoidingView
    //   behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    //   keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    // style={{flex: 1}}
    // >
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: vw * 2,
        paddingVertical: vh,
      }}>
      <TouchableOpacity
        style={{
          backgroundColor: colors.secondary,
          width: widthPixel(42),
          height: heightPixel(42),
          borderRadius: 10,
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: vw * 2,
        }}
        // onPress={() => {
        //   const plusHandler = (renderInputToolbar as any)
        //     .plusHandler as (() => void) | undefined;
        //   if (plusHandler) {
        //     plusHandler();
        //     return;
        //   }
        //   console.log('Plus icon pressed');
        // }}
        >
        <Image
          source={images.icons.plus}
          style={{
            width: widthPixel(14),
            height: heightPixel(14),
            resizeMode: 'contain',
            tintColor: 'black',
          }}
        />
      </TouchableOpacity>

      <View
        style={{
          flex: 1,
          backgroundColor: 'white',
          paddingHorizontal: vw * 4,
          borderRadius: widthPixel(10.57),
          marginRight: vw * 2,
        }}>
        <Composer
          {...props}
          placeholder="Write message..."
          text={text}
          onTextChanged={setText}
          textInputStyle={{
            color: colors.black,
            fontSize: 14,
          }}
        />
      </View>

      <TouchableOpacity
        onPress={() => {
          if (text.trim().length > 0) {
            onSend([
              {
                _id: Date.now(),
                text,
                createdAt: new Date(),
                user: {
                  _id: String(currentUserId ?? 0),
                  name: currentUserName ?? 'You',
                },
              },
            ]);
            setText('');
          }
        }}
        style={{
          backgroundColor: colors.orange,
          width: widthPixel(42),
          height: heightPixel(42),
          borderRadius: 10,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Image
          source={images.icons.send}
          style={{
            width: widthPixel(17),
            height: heightPixel(17),
            resizeMode: 'contain',
          }}
        />
      </TouchableOpacity>
    </View>
    // </KeyboardAvoidingView>
  );
};

export const renderComposer = (props: any) => (
  <Composer
    {...props}
    placeholder="Write Message..."
    placeholderTextColor={colors.gray}
    textInputStyle={{
      color: colors.black,
      fontSize: 14,
      borderRadius: vh * 1.5,
      paddingHorizontal: vw * 4,
      marginLeft: 0,
      marginRight: 0,
    }}
  />
);
console.log();

export const renderMessageText = (props: any) => {
  const rawText = props.currentMessage?.text ?? '';

  // Try to parse JSON-based special message types
  try {
    const parsed = JSON.parse(rawText);

    // 1) Call invite messages -> render as simple label
    if (parsed?.type === 'call_invite' && parsed?.callType) {
      const displayText =
        parsed.callType === 'audio' ? 'Audio Call' : 'Video Call';

      const modifiedProps = {
        ...props,
        currentMessage: {
          ...props.currentMessage,
          text: displayText,
        },
      };

      return (
        <MessageText
          {...modifiedProps}
          textStyle={{
            left: {color: 'black'},
            right: {color: colors.secondary},
          }}
        />
      );
    }

    // 2) Gift / greeting card sticker messages -> render as visual card
    if (parsed?.type === 'gift_sticker') {
      const title = parsed.title || 'Gift';
      const imageUri = parsed.image || '';

      return (
        <View
          style={{
            width: widthPixel(140),
            borderRadius: widthPixel(16),
            overflow: 'hidden',
            backgroundColor: 'white',
          }}>
          <View
            style={{
              width: '100%',
              height: widthPixel(120),
              backgroundColor: '#F5F5F5',
            }}>
            {imageUri ? (
              <Image
                source={{uri: imageUri}}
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
                  size={12}
                  weight="medium"
                  style={{color: colors.darkGray, textAlign: 'center'}}>
                  Gift
                </Text>
              </View>
            )}
          </View>
          <View
            style={{
              paddingHorizontal: widthPixel(8),
              paddingVertical: heightPixel(6),
            }}>
            <Text
              family="PlusJakartaSans"
              size={12}
              weight="semibold"
              numberOfLines={1}
              style={{color: colors.darkBlack}}>
              {title}
            </Text>
          </View>
        </View>
      );
    }
  } catch (e) {
    // Not a JSON message, fall back to default handling
  }

  // Default: normal text message
  return (
    <MessageText
      {...props}
      textStyle={{
        left: {color: 'black'},
        right: {color: colors.secondary},
      }}
    />
  );
};
export const renderBubble = (props: any) => {
  const isRight = props.position === 'right';

  return (
    <View style={{marginBottom: vh}}>
      <Bubble
        {...props}
        // Do NOT render time inside bubble; we'll place it outside below
        renderTime={() => null}
        renderMessageText={renderMessageText}
        wrapperStyle={{
          left: {
            backgroundColor: 'white',
            paddingHorizontal: vw * 3,
            paddingVertical: vh,
            borderTopLeftRadius: vw * 4,
            borderTopRightRadius: vw * 4,
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: vw * 4,
          },
          right: {
            backgroundColor: colors.orange,
            paddingHorizontal: vw * 3,
            paddingVertical: vh,
            borderTopLeftRadius: vw * 4,
            borderTopRightRadius: 0,
            borderBottomLeftRadius: vw * 4,
            borderBottomRightRadius: vw * 4,
          },
        }}
      />
      <View
        style={{
          marginTop: vh * 0.5,
          paddingHorizontal: vw * 3,
          width: '100%',
          alignItems: isRight ? 'flex-end' : 'flex-start',
        }}>
        <Text
          style={{
            color: colors.darkGray,
            fontSize: 10,
          }}>
          {new Date(props.currentMessage.createdAt).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </Text>
      </View>
    </View>
  );
};
const renderTime = (props: any) => {
  const isUser = props.currentMessage.user._id === (props.currentUserId ?? 0);

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        marginTop: vh * 0.5,
      }}>
      <Text
        style={{
          color: isUser ? colors.black : colors.darkGray,
          fontSize: 10,
        }}>
        {new Date(props.currentMessage.createdAt).toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        })}
      </Text>
    </View>
  );
};

const renderMessage = (props: any) => (
  <Text style={{fontSize: 14, color: colors.darkBlack, lineHeight: vh * 2.2}}>
    {props.currentMessage.text}
  </Text>
);
