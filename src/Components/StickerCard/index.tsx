import React, {useState} from 'react';
import {View, Image, TouchableOpacity} from 'react-native';
import {images} from '../../Assets/Images';
import Text from '../Text';
import styles from './styles';

interface StickerCardProps {
  imageSource: any;
  title: string;
  description: string;
  price: number;
  quantity?: number;
  showBuyButton?: boolean;
  showQuantityBox?: boolean;
  showQuantityControls?: boolean;
  onPress?: () => void;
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
  const [currentQty, setCurrentQty] = useState(quantity);

  const handleIncrease = () => setCurrentQty(prev => prev + 1);
  const handleDecrease = () => {
    if (currentQty > 1) setCurrentQty(prev => prev - 1);
  };

  const handleBuy = () => {
    console.log(`Buying ${currentQty} of ${title}`);
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={styles.container}>
      <Image source={imageSource} style={styles.stickerImage} />
      <View style={styles.infoSection}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>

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
                <Text style={styles.circleButtonText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.quantityText}>{currentQty}</Text>
              <TouchableOpacity
                onPress={handleIncrease}
                style={styles.circleButton}>
                <Text style={styles.circleButtonText}>＋</Text>
              </TouchableOpacity>
            </View>
          )}

          <Image source={images.icons.coins} style={styles.icon} />
          <Text style={styles.price}>{price} coins</Text>
        </View>

        {showBuyButton && (
          <TouchableOpacity onPress={handleBuy} style={styles.buyButton}>
            <Image source={images.icons.surprise} style={styles.buyIcon} />
            <Text style={styles.buyText}>Buy</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default StickerCard;
