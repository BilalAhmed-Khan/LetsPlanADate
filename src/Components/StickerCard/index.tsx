import React, {useState} from 'react';
import {View, TouchableOpacity, Image} from 'react-native';
import {useTranslation} from 'react-i18next';
import {images} from '../../Assets/Images';
import Text from '../Text';
import styles from './styles';
import Row from '../Row';
import {widthPixel} from '../../Utils/helpers';
import SafeImage from '../SafeImage';

interface StickerCardProps {
  imageSource: any;
  title: string;
  description: string;
  price: number;
  quantity?: number;
  showBuyButton?: boolean;
  showQuantityBox?: boolean;
  showQuantityControls?: boolean;
  onPress?: (qty?: number) => void;
}

const StickerCard: React.FC<StickerCardProps> = ({
  imageSource,
  title,
  description,
  price,
  quantity = 1,
  showBuyButton = true,
  showQuantityBox = false,
  showQuantityControls = false,
  onPress,
}) => {
  const {t} = useTranslation('common');
  const [currentQty, setCurrentQty] = useState(quantity);

  const handleIncrease = () => setCurrentQty(prev => prev + 1);
  const handleDecrease = () => {
    if (currentQty > 1) setCurrentQty(prev => prev - 1);
  };

  const handleBuy = () => {
    onPress?.(currentQty);
  };

  return (
    <TouchableOpacity
      // onPress={onPress}
      activeOpacity={1}
      style={styles.container}>
      <View style={{ flex: 0.35 }}>
        <SafeImage source={imageSource} style={styles.stickerImage} />
      </View>
      <View style={{ flex: 0.65, justifyContent: "space-evenly", height: "100%" }}>
        <Text size={16} weight='semibold'>{title}</Text>
        <Text style={styles.description} size={12} family='PlusJakartaSans' lines={2} weight='semibold'>{description}</Text>
        <Row style={{marginVertical: 0, gap: widthPixel(6)}} align="center">
          <Image source={images.icons.coins} style={styles.icon} />
          <Text size={12} weight="semibold">
            {t('myPurchase.item.coins', {count: price})}
          </Text>
        </Row>
        <View style={styles.priceRow}>
          {showQuantityBox && !showQuantityControls && (
            <View style={styles.quantityBox}>
              <Text style={styles.quantityText}>{currentQty}</Text>
            </View>
          )}

          {showQuantityControls && (
            <View style={styles.quantityControls}>
              <TouchableOpacity
                onPress={handleDecrease}
                style={styles.circleButton}>
                <Text style={styles.circleButtonText} family="PlusJakartaSans">
                  −
                </Text>
              </TouchableOpacity>
              <Text
                style={styles.quantityText}
                size={16}
                weight="semibold"
                family="PlusJakartaSans">
                {currentQty}
              </Text>
              <TouchableOpacity
                onPress={handleIncrease}
                style={styles.circleButton}>
                <Text style={styles.circleButtonText} family="PlusJakartaSans">
                  ＋
                </Text>
              </TouchableOpacity>
            </View>
          )}
          {showBuyButton && (
            <TouchableOpacity onPress={handleBuy} style={styles.buyButton}>
              <Image source={images.icons.surprise} style={styles.buyIcon} />
              <Text
                size={10}
                family="PlusJakartaSans"
                weight="medium">
                {t('myPurchase.item.buyButton')}
              </Text>
            </TouchableOpacity>
          )}
        </View>


      </View>

    </TouchableOpacity>
  );
};

export default StickerCard;
