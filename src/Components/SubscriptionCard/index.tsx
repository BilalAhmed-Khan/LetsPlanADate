import { View, Image } from 'react-native';
import { styles } from './styles';
import Text from '../Text';
import Row from '../Row';
import { images } from '../../Assets/Images';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import { useTranslation } from 'react-i18next';

type SubscriptionCardProps = {
  title?: string;
  subscriptionType?: string;
  subscribedOn?: string;
  expiresOn?: string;
  pricePaid?: string;
  discount?: string;
};

const SubscriptionCard = ({
  title,
  subscriptionType,
  subscribedOn,
  expiresOn,
  pricePaid,
  discount,
}: SubscriptionCardProps) => {
  const { t } = useTranslation('common');

  const displayTitle =
    title ?? t('subscriptionLogs.card.defaultTitle');
  const displayType =
    subscriptionType ?? t('subscriptionLogs.card.defaultType');
  const displaySubscribedOn =
    subscribedOn ?? t('subscriptionLogs.card.defaultSubscribedOn');
  const displayExpiresOn =
    expiresOn ?? t('subscriptionLogs.card.defaultExpiresOn');
  const displayPricePaid =
    pricePaid ?? t('subscriptionLogs.card.defaultPricePaid');
  const displayDiscount =
    discount ?? t('subscriptionLogs.card.defaultDiscount');

  return (
    <View style={styles.container}>
      <Text size={18} weight="semibold" style={styles.mainText}>
        {displayTitle}
      </Text>
      <Row justify="space-between" align='center' style={{ flexWrap: "wrap" }}>
        <View style={{ width: "45%", marginBottom: heightPixel(10) }}>
          <Text style={styles.label} family='PlusJakartaSans' weight='semibold'>
            {t('subscriptionLogs.card.subscriptionTypeLabel')}
          </Text>
          <Text style={styles.value}>{displayType}</Text>
        </View>
        {expiresOn && (
          <View style={{ width: "45%", marginBottom: heightPixel(10) }}>
            <Text style={styles.label} family='PlusJakartaSans' weight='semibold'>
              {t('subscriptionLogs.card.expiresOnLabel')}
            </Text>
            <Text style={styles.value}>{displayExpiresOn}</Text>
          </View>
        )}
        <View style={{ width: "45%", marginBottom: heightPixel(10) }}>
          <Text style={styles.label} family='PlusJakartaSans' weight='semibold'>
            {t('subscriptionLogs.card.pricePaidLabel')}
          </Text>
          <Text style={styles.value}>{displayPricePaid}</Text>
        </View>
        <View style={{ width: "45%", marginBottom: heightPixel(10) }}>
          <Text style={styles.label} family='PlusJakartaSans' weight='semibold'>
            {t('subscriptionLogs.card.subscribedOnLabel')}
          </Text>
          <Text style={styles.value}>{displaySubscribedOn}</Text>
        </View>
        <View style={{ width: "45%", marginBottom: heightPixel(10) }}>
          <Text style={styles.label} family='PlusJakartaSans' weight='semibold'>
            {t('subscriptionLogs.card.discountLabel')}
          </Text>
          <Row align='center' style={{ marginVertical: 0, gap: widthPixel(5) }}>
            <Text style={styles.value}>{displayDiscount}</Text>
            <Image source={images.icons.coins} style={styles.coinIcon} />
          </Row>
        </View>
      </Row>
    </View>
  );
};

export default SubscriptionCard;
