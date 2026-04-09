import { StackScreenProps } from '@react-navigation/stack';
import { ChangeEvent, ReactNode } from 'react';
import {
  FlexAlignType,
  ImageSourcePropType,
  ImageStyle,
  KeyboardTypeOptions,
  ReturnKeyType,
  StyleProp,
  TextInputProps,
  TextProps,
  TextStyle,
  ViewStyle,
} from 'react-native';
import { number } from 'yup';

export interface IPhoneNumberInputs {
  required?: boolean;
  requiredStyle?: any;
  labelStyle?: any;
  focused?: boolean;
  onChange: (text: string) => void;
  names?: string;
  containerStyle?: any;
  value?: string;
  style?: any;
  touched: any;
}

export interface IRadioGroupOption {
  label: string;
  value: string;
}

export interface IRadioGroup {
  label: string;
  value: string;
  onChange: (val: string) => void;
  options?: IRadioGroupOption[];
}

export interface IDropDown {
  items: { label: string; value: string }[];
  placeholder: string;
  onChangeValue: (f: string) => void;
  value: string;
  name?: string;
  style?: StyleProp<ViewStyle>;
  label?: string;
  labelStyle?: StyleProp<TextStyle>;
  required?: boolean;
  requiredStyle?: StyleProp<ViewStyle>;
}

export interface IHyperLink {
  text: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  family?: 'Poppins' | 'NotoSans';
  disabled?: boolean;
  underline?: boolean;
  size?: number;
  weight?: 'regular' | 'medium' | 'semibold' | 'bold';
}

export interface IAuthWrapper {
  children: ReactNode;
  header: string;
  subHeader?: string;
}
export interface ITouchableInput {
  name?: string;
  containerStyle?: StyleProp<ViewStyle>;
  placeholder: string;
  onPress: () => void;
  value?: any;
  textInputContainerStyle?: StyleProp<TextStyle>;
  placeholderTextColor?: any;
  rightIcon?: ImageSourcePropType;
  leftIcon?: ImageSourcePropType;
  rightIconStyle?: StyleProp<ImageStyle>;
  label?: string;
  labelStyle?: StyleProp<TextStyle>;
  required?: boolean;
  requiredStyle?: StyleProp<ViewStyle>;
  textInputStyle?: StyleProp<TextStyle>;
}

export interface IFilterValueSelectionPopup {
  visible: boolean;
  // button?: {text: string; onPress?: () => void; isLoading?: boolean}[];
  onClose: () => void;
  options?: Array<Object>;
  heading?: string;
  subheading: string;
  status?: 'correct' | 'upload' | 'warning';
  onNext?: () => void;
  onSelect?: (selected: string | string[] | null, showIfRanOut?: boolean) => void;
  initialValue?: string | string[] | null;
  /** When true, the "Show Other People If I Run Out" toggle starts on. */
  initialShowIfRanOut?: boolean;
  /**
   * When true, renders the popup content directly instead of using a native Modal.
   * Useful when this popup is used inside another Modal (e.g. iOS, where nested Modals can be problematic).
   */
  withinParentModal?: boolean;
  /** When true, allows selecting multiple options. When false/undefined, uses heading-based detection. */
  multiSelect?: boolean;
}

export interface IDialoxgBox {
  visible: boolean;
  button?: { text: string; onPress?: () => void; isLoading?: boolean }[];
  onClose: () => void;
  heading?: string;
  subheading: string;
  status?: 'correct' | 'upload' | 'warning';
  containerStyle?: any;
}

export interface IFiltersPopup {
  visible: boolean;
  button?: { text: string; onPress?: () => void; isLoading?: boolean }[];
  onClose: () => void;
  heading?: string;
  subheading: string;
  status?: 'correct' | 'upload' | 'warning';
}

export interface IReasonBox {
  visible: boolean;
  button?: { text: string; onPress?: () => void; isLoading?: boolean }[];
  onClose: () => void;
  heading?: string;
  subheading: string;
  status?: 'correct' | 'upload' | 'warning';
  onPress: () => void;
}
export interface IReminderModal {
  visible: boolean;
  button?: { text: string; onPress?: () => void; isLoading?: boolean }[];
  onClose: () => void;
  heading?: string;
  subheading: string;
  status?: 'correct' | 'upload' | 'warning';
  onPress: () => void;
}
export interface IDeleteModal {
  visible: boolean;
  button?: { text: string; onPress?: () => void; isLoading?: boolean }[];
  onClose: () => void;
  heading?: string;
  subheading: string;
  status?: 'correct' | 'upload' | 'warning';
  onPress: () => void;
}
export interface IVerifyModal {
  visible: boolean;
  onClose: () => void;
  heading: string;
  subheading: string;
  onPress: () => void;
}
export interface IPhoneNumberInput {
  required?: boolean;
  requiredStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  onChange: (e: string) => void;
  onChangeCountry?: (e: string) => void;
  name: string;
  label?: string;
  value?: string;
  country_code?: any;
}

export interface IText extends TextProps {
  children: ReactNode;
  style?: StyleProp<TextStyle>;
  weight?: 'regular' | 'medium' | 'semibold' | 'bold';
  family?: 'JosefinSans' | 'PlusJakartaSans';
  lines?: number;
  size?: number;
}

export interface IRow {
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
  justify?:
  | 'flex-start'
  | 'flex-end'
  | 'center'
  | 'space-between'
  | 'space-around'
  | 'space-evenly';
  align?: FlexAlignType;
}

export interface IButton {
  text: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  weight?: 'regular' | 'medium' | 'semibold' | 'bold';
  secondary?: boolean;
  isLoading?: boolean;
  disabled?: boolean;
  size?: number;
  rightIcon?: boolean;
  textStyle?: StyleProp<TextStyle>;
}

export interface IInputField extends TextInputProps {
  name?: string;
  label?: string;
  error?: string;
  leftIcon?: ImageSourcePropType;
  children?: React.ReactNode;
  rightIcon?: ImageSourcePropType;
  leftIconStyle?: {};
  rightIconStyle?: {};
  onPressRightIcon?: () => void;
  secureTextEntry?: boolean;
  eyeIconStyle?: {};
  containerStyle?: {};
  disabled?: boolean;
  textInputContainerStyle?: {};
  labelStyle?: TextStyle;
  requiredStyle?: TextStyle;
  placeholderTextColor?: string;
  onChangeText?: (value?: any) => void;
  value?: string;
  placeholder?: string;
  style?: {};
  returnKeyType: ReturnKeyType | 'default';
  multiline?: boolean;
  required?: boolean;
  keyboardType?: KeyboardTypeOptions;
}

export type GeneralParamList = {
  MainNavigator: {
    screen:
    | 'Notitfications'
    | 'AppNavigation'
    | 'EditProfile'
    | 'VerficationCode';
  };
  Notitfications: undefined;
  AuthNavigator: {
    screen:
    | 'Login'
    | 'ForgotPassword'
    | 'VerificationCode'
    | 'RecoverPassword'
    | 'Signup'
    | 'MothersProfile'
    | 'ForgotOptions';
  };
  AppNavigation: { screen: 'BottomNavigation' | 'DrawerNavigation' };
  Signup: undefined;
  Login: undefined;
  GenderScreen: undefined;
  MothersProfile: undefined;
  ForgotOptions: undefined;
  ForgotPassword: undefined;
  AboutMe: undefined;
  VoiceRecorder: { returnTo?: string } | undefined;
  UsernameScreen: undefined;
  SetPassword: undefined;
  RecentPictures: undefined;
  OptionsScreen: undefined;
  RelationshipScreen: undefined;
  IntroductionPlayer: { track?: any; returnTo?: string } | undefined;
  LifeStyleScreen: undefined;
  PrimaryLocation: undefined;
  GenderPrefrence: undefined;
  HobbiesScreen: undefined;
  AddVideos: undefined;
  DateofBirth: undefined;
  DistancePrefernce: undefined;
  VerificationCode: { email: string };
  RecoverPassword: { email: string; token: string };
  DrawerNavigation: {
    screen:
    | 'BottomNavigation'
    | 'NotificationStack'
    | 'SubscriptonFeatureStack'
    | 'AboutUsStack'
    | 'SubscriptionStack'
    | 'GiftStoreStack'
    | 'CoinStore'
    | 'ReferAFriend'
    | 'BlockStack'
    | 'CoinStoreStack'
    | 'ReferAFriendStack'
    | 'SettingsStack';
  };
  BottomNavigation: {
    screen: 'HomeStack' | 'ChatStack' | 'ProfileStack' | 'SettingsStack';
  };
  AgreementNavigation: { screen: 'Terms & Conditions' | 'Privacy Policy' };
  'Terms & Conditions': undefined;
  'Privacy Policy': undefined;
  HomeStack: { screen: 'Home' };
  Home: undefined;
  ProfileStack: { screen: 'MyProfile' };
  MyProfile: undefined;
  EditProfile: undefined;
  ContactUsStack: { screen: 'ContactUs' };
  ContactUs: undefined;
  AboutUsStack: { screen: 'AboutUs' };
  AboutUs: undefined;
  NotificationStack: { screen: 'NotificationSettings' };
  NotificationSettings: undefined;
  forgotEmailValidation: undefined;
  SubscrptionPlan: undefined;
  ChatIntroduction: undefined;
  SubscriptionLogs: undefined;
  PaymentDetails: undefined;
  PaymentMethods: undefined;
  StripeCheckout: {
    planId: number;
    planName: string;
    price: string;
    interval: string;
    stripePriceId: string;
    planSlug?: string;
  };
  YouTubeWebView: undefined;
  ChatScreen: undefined;
  ChatDetails: undefined;
  Unity: {
    chatId: string | number;
    currentUserId?: string | number;
    otherUserId?: string | number | null;
    /** Set when opening from ChatDetails "Play game" so each open remounts Unity (fresh native player). */
    unitySessionKey?: number;
  };
  CallScreen: {
    chatId: string | number;
    callType?: 'video';
    name?: string;
    image?: string;
    otherUserId?: string | number | null;
    callId?: string;
  };
  AudioCallScreen: {
    chatId: string | number;
    name?: string;
    image?: string;
    otherUserId?: string | number | null;
    callId?: string;
  };
  WorkTogther: {
    chatId?: string | number;
    otherUserId?: string | number | null;
    currentUserId?: string | number;
  };
  ChangePassword: undefined;
  BlockedUser: undefined;
  ReminderScreen: undefined;
  AutoReply: undefined;
  MyPurchase: undefined;
  setting: undefined;
  UpgradeSubscription: undefined;
  VerifyYourProfile: undefined;
  HelpCenter: undefined;
  Faqs: undefined;
  PrivacyPolicy: undefined;
  AffiliateLink: undefined;
  HideProfile: undefined;
  MessageControl: undefined;
  TermOfUse: undefined;
  Notifications: undefined;
  ViewProfile: undefined;
  CoinStore: undefined;
  ReferAFriend: undefined;
  BlockStack: undefined;
  CoinStoreStack: undefined;
  ReferAFriendStack: undefined;
  SubscriptionStack: undefined;
  GiftStoreStack: undefined;
};

export type GeneralScreenProps<T extends keyof GeneralParamList> =
  StackScreenProps<GeneralParamList, T>;

export interface PhoneNumberTextInputProps extends TextInputProps {
  error?: string;
  submitted?: boolean;
  onChangeText: (e: string | ChangeEvent<any>) => void;
  onChangeCountry: (
    e1: string | ChangeEvent<any>,
    e2: string | ChangeEvent<any>,
  ) => void;
  value?: string;
  label?: string;
  defaultCode?: string;
  onBlur: (e: string | ChangeEvent<any>) => void;
}
export interface IMedicalRport {
  date: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female';
  gestation: string;
  edd: string;
  gravidity: number;
  parity: number;
  miscarriage: string;
  cSection: string;
  naturalDelivery: string;
  pastMedicalHistory: string[];
  allergies: string[];
  medications: string[];
  smoker: boolean;
  alcoholConsumption: string;
  recreationalDrugs: boolean;
  emergencyContacts: { name: string; relation: string; phone: string }[];
}

export interface IProfile {
  id: number | null;
  full_name: string;
  username: string;
  type: string;
  email: string;
  email_verified_at: string | null;
  stripe_customer_id: string;
  phone: string;
  country_code: string | null;
  dial_code: string | null;
  image: string | null;
  status: number;
  device_token: string | null;
  language: string;
  date_of_birth: string;
  gender: string;
  about: string | null;
  about_match: string | null;
  /**
   * Optional subscriptions object returned from `user/search` API.
   * Used to determine whether to show the subscription badge on profiles.
   */
  subscriptions?: any;
  created_at: string | null;
  updated_at: string | null;
}

export interface ISearchProfilesResponse {
  data: IProfile[];
  links: {
    first: string;
    last: string;
    prev: string | null;
    next: string | null;
  };
  meta: {
    current_page: number;
    from: number;
    last_page: number;
    links: Array<{
      url: string | null;
      label: string;
      active: boolean;
    }>;
    path: string;
    per_page: number;
    to: number;
    total: number;
  };
  status: boolean;
  execution_time: string;
}

// export interface IBabyReport {}
