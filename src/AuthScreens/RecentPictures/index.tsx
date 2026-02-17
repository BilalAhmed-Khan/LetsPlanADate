import React, { useState } from 'react';
import { FlatList, View } from 'react-native';
import Header from '../../Components/Header';
import UploadCard from '../../Components/UploadCard';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { vw } from '../../Utils/helpers';
import { AddMore } from '../../Components/AddMore';
import Button from '../../Components/Button';
import { navigate } from '../../Utils/navigation';
import { useUpdateProfileMediaMutation } from '../../Redux/Apis/User';
import { useTranslation } from 'react-i18next';

interface ImageItem {
  id: string;
  source?: any;
  privacy?: string;
  isNew?: boolean; // Track if this is a new upload
  originalId?: string; // Keep track of original ID for updates
}

const initialImageData: ImageItem[] = [
  { id: '1' },
  { id: '2' },
  { id: '3' },
  { id: '4' },
  { id: '5' },
  { id: '6' },
];

const RecentPictures = () => {
  const { t } = useTranslation('onboarding');
  const [images, setImages] = useState<ImageItem[]>(initialImageData);
  const [deletedImageIds, setDeletedImageIds] = useState<string[]>([]);

  const [updateProfileMedia, { isLoading }] = useUpdateProfileMediaMutation();

  const handleImageUpload = (id: string, imageSource: any) => {
    setImages(prev =>
      prev.map(item => (item.id === id ? { ...item, source: imageSource, isNew: true } : item)),
    );
  };

  const handleRemoveImage = (id: string) => {
    const itemToRemove = images.find(item => item.id === id);

    // If this was an existing image (not new), add to deleted list
    if (itemToRemove && !itemToRemove.isNew && itemToRemove.source) {
      setDeletedImageIds(prev => [...prev, id]);
    }

    setImages(prev => prev.map(item => (item.id === id ? { id: item.id } : item)));
  };

  const handlePrivacyChange = (id: string, privacy: string) => {
    setImages(prev =>
      prev.map(item => (item.id === id ? { ...item, privacy } : item)),
    );
  };

  const handleAddMore = () => {
    const newItems = [];
    for (let i = 0; i < 3; i++) {
      const newId = images.length + i + 1;
      newItems.push({ id: newId.toString(), isNew: true });
    }
    setImages([...images, ...newItems]);
  };

  // src/AuthScreens/RecentPictures/index.tsx
  const formatDataForBackend = () => {
    const uploadedImages = images.filter(img => img.source && img.privacy);
    const formData = new FormData();

    uploadedImages.forEach((img, index) => {
      formData.append(`images[${index}][privacy_type]`, (img.privacy || 'public').toLowerCase());
      formData.append(`images[${index}][index]`, String(index + 1));
      if (img.isNew && img.source) {
        formData.append(`images[${index}]`, {
          uri: img.source.uri,
          type: img.source.type || 'image/jpeg',
          name: img.source.name || `image_${index}.jpg`,
        });
      } else {
        formData.append(`images[${index}][image_id]`, img.id);
      }
    });

    if (deletedImageIds.length) {
      formData.append('delete_image_ids', JSON.stringify(deletedImageIds));
    }
    return formData;
  };

  const handleNext = async () => {
    // const selectedImages = images.filter(img => img.source);
    // if (selectedImages.length === 0) {
    //   console.log('No Images', 'Please add at least one image before proceeding');
    //   return;
    // }

    // // Check if all images have privacy settings
    // const imagesWithoutPrivacy = selectedImages.filter(img => !img.privacy);
    // if (imagesWithoutPrivacy.length > 0) {
    //   console.log('Privacy Settings', 'Please set privacy for all images');
    //   return;
    // }

    // Format data for backend
    const backendData = formatDataForBackend();
    console.log('Backend Data:', backendData);

    const response = await updateProfileMedia(backendData).unwrap();
    console.log('Update Profile Media Response:', response);

    if (response?.data?.status) {
      navigate('AddVideos');
    }
  };

  const getSelectedCount = () => {
    return images.filter(img => img.source).length;
  };

  return (
    <AppWrapper scroll={false} contentContainerStyle={{ paddingTop: '2%' }}>
      <Header
        heading={t('recentPictures.heading')}
        headingSize={28}
        subheading={t('recentPictures.subheading')}
      />

      <FlatList
        data={images}
        keyExtractor={item => item.id}
        numColumns={3}
        contentContainerStyle={{ paddingHorizontal: vw }}
        columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: 20 }}
        renderItem={({ item }) => (
          <View style={{ width: '33%' }}>
            <UploadCard
              source={item.source}
              visible={!!item.source}
              isPlaceholder={!item.source}
              onUpload={(imageSource) => handleImageUpload(item.id, imageSource)}
              onRemove={() => handleRemoveImage(item.id)}
              onPrivacyChange={(privacy) => handlePrivacyChange(item.id, privacy)}
            />
          </View>
        )}
        ListFooterComponent={() => (
          <View style={{ alignSelf: 'flex-start' }}>
            <AddMore onPress={handleAddMore} />
          </View>
        )}
      />

      <Button
        text={t('common.next')}
        onPress={handleNext}
        isLoading={isLoading}
        style={{ marginTop: '10%' }}
        disabled={getSelectedCount() === 0}
      />
    </AppWrapper>
  );
};

export default RecentPictures;
