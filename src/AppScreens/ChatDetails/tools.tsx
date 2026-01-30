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
        onPress={() => {
          console.log('Plus icon pressed');
        }}>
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
  // Check if message is a call_invite JSON and display "Audio Call" or "Video Call"
  let displayText = props.currentMessage?.text ?? '';
  try {
    const parsed = JSON.parse(displayText);
    if (parsed?.type === 'call_invite' && parsed?.callType) {
      displayText = parsed.callType === 'audio' ? 'Audio Call' : 'Video Call';
    }
  } catch (e) {
    // Not a JSON message, use as-is
  }

  // If the text was modified, create a modified message object
  const modifiedProps = displayText !== props.currentMessage?.text
    ? {
        ...props,
        currentMessage: {
          ...props.currentMessage,
          text: displayText,
        },
      }
    : props;

  return (
    <MessageText
      {...modifiedProps}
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
