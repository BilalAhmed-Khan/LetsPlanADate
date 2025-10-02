import { Image, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import { styles } from './styles';
import React, { useState } from 'react';
import { vw } from '../../Utils/helpers';
import CommonRadioButton from '../CommonRadioButton';
import { images } from '../../Assets/Images';
import ImagePicker from 'react-native-image-crop-picker';

interface UploadCardProps {
  source?: any;
  visible?: boolean;
  isPlaceholder?: boolean;
  onUpload?: (imageSource: any) => void;
  onRemove?: () => void;
  onPrivacyChange?: (privacy: string) => void;
  mediaType?: 'photo' | 'video';
}

const UploadCard = ({
  source,
  visible,
  isPlaceholder = false,
  onUpload,
  onRemove,
  onPrivacyChange,
  mediaType = 'photo',
}: UploadCardProps) => {
  const [selected, setSelected] = useState<string>('');
  const [hasImage, setHasImage] = useState(!isPlaceholder);
  const [uploading, setUploading] = useState(false);

  const openGallery = async () => {
    try {
      setUploading(true);
      const image = await ImagePicker.openPicker({
        cropping: mediaType === 'photo',
        compressImageQuality: mediaType === 'photo' ? 0.8 : undefined,
        mediaType: mediaType,
        multiple: false,
      });

      handleImageSelected(image);
    } catch (error: any) {
      if (error?.code !== 'E_PICKER_CANCELLED') {
        console.log('Error', 'Failed to pick image from gallery');
      }
    } finally {
      setUploading(false);
    }
  };

  const handleImageSelected = (image: any) => {
    const file = { uri: image.path, name: image.filename || (mediaType === 'video' ? 'video.mp4' : 'image.jpg'), type: image.mime || (mediaType === 'video' ? 'video/mp4' : 'image/jpeg') };
    setHasImage(true);
    setSelected('Public');
    onPrivacyChange?.('Public');
    onUpload?.(file);
  };

  const handlePrivacySelect = (value: string) => {
    setSelected(value);
    onPrivacyChange?.(value);
  };

  const handleRemove = () => {
    setHasImage(false);
    setSelected('');
    onRemove?.();
  };

  return (
    <View style={{ marginHorizontal: vw }}>
      <View style={[styles.container, !hasImage && { justifyContent: 'center', alignItems: 'center' }]}>
        <TouchableOpacity
          style={{ position: 'relative' }}
          onPress={openGallery}
          disabled={uploading}
        >
          {uploading ? (
            <View style={[styles.image, { justifyContent: 'center', alignItems: 'center' }]}>
              <ActivityIndicator size="small" color="#grey" />
            </View>
          ) : (
            <Image
              source={hasImage ? source : mediaType === 'photo' ? images.icons.plus : images.icons.video}
              style={[
                styles.image,
                !hasImage && styles.placeholderImage,
              ]}
            />
          )}
        </TouchableOpacity>

        {/* Remove button - only show when image is uploaded */}
        {hasImage && !uploading && (
          <TouchableOpacity
            style={styles.removeButton}
            onPress={handleRemove}
          >
            <Image
              source={images.icons.cross}
              style={styles.removeIcon}
            />
          </TouchableOpacity>
        )}
      </View>

      {hasImage && !uploading && (
        <CommonRadioButton
          options={['Public', 'Private']}
          selected={selected}
          onSelect={handlePrivacySelect}
        />
      )}
    </View>
  );
};

export default UploadCard;
