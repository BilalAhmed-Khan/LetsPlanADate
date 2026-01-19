import {FlatList, View} from 'react-native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import FaqCard from '../../Components/FaqCard';
const data = [
  {
    id: 1,
    Question: "What is Let's Plan a Date?",
    Ans: "Let's Plan a Date is a dating app and website built to help people connect through meaningful interactions and effortlessly plan fun, thoughtful dates.",
  },
  {
    id: 2,
    Question: 'How do I create an account?',
    Ans: 'Download the app or visit the website, sign up using your email or phone number, upload a photo, and complete your profile details to begin matching.',
  },
  {
    id: 3,
    Question: 'Is the app free?',
    Ans: 'Yes! It is free for everyone to use for their first 30 days. After 30 days of your initial sign up date you must pay be for a subscription.',
  },
  {
    id: 4,
    Question: 'How does the matching system work?',
    Ans: 'Our algorithm recommends compatible matches based on shared interests, preferences, and proximity. You can also enter in your own search criteria to find matches.',
  },
  {
    id: 5,
    Question: 'How does the date-planning feature work?',
    Ans: 'Once matched, you can explore curated date ideas, suggest plans, vote on date options, and confirm all details right from within the chat. You can even schedule a virtual date or play interactive games with your matches right here on the app.',
  },
  {
    id: 6,
    Question: 'How do I verify my profile?',
    Ans: 'Use our photo verification feature to upload a selfie and picture of your photo ID. Once verified you can start using the app.',
  },
  {
    id: 7,
    Question: 'How do I block or report someone?',
    Ans: 'Go to their profile and select "Report" or "Block." Our safety team reviews all reports quickly to keep our community secure.',
  },
  {
    id: 8,
    Question: 'Is my information protected?',
    Ans: 'Absolutely. We use industry-standard encryption and never sell personal information. Location is only used to show relevant matches.',
  },
  {
    id: 9,
    Question: 'Are my photos visible to everyone?',
    Ans: "Your photos are only visible to other Let's Plan a Date users. Private photos can be locked and shared only with chosen matches.",
  },
  {
    id: 10,
    Question: 'How do I cancel my subscription?',
    Ans: 'You can cancel anytime through your settings.',
  },
  {
    id: 11,
    Question: 'Can I delete my account?',
    Ans: "Yes. Go to Settings → Account → Delete Account. Deletion is permanent. You can also choose to just Deactivate Account so all of the account information is stored and you don't have to create an entirely new profile if you decide to reactivate it.",
  },
  {
    id: 12,
    Question: 'How do I reset my password?',
    Ans: 'Click "Forgot Password" on the login screen and follow the instructions sent to your email.',
  },
  {
    id: 13,
    Question: 'How do I contact customer support?',
    Ans: 'Visit Settings → Help & Support or email us at support@letsplanadate.com.',
  },
  {
    id: 14,
    Question: 'Do you offer in-app help resources?',
    Ans: "Yes! You'll find safety tips, community guidelines, and troubleshooting steps under Help & Support in the app menu.",
  },
];
const Faqs = () => {
  return (
    <AppWrapper contentContainerStyle={{paddingTop: '15%'}}>
  
      <FlatList
        showsVerticalScrollIndicator={false}
        data={data}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <FaqCard
            Ans={item.Ans}
            Question={item.Question}
          />
        )}
      />
    </AppWrapper>
  );
};
export default Faqs;
