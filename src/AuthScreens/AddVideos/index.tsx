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

interface VideoItem {
  id: string;
  source?: any;
  privacy?: string;
  isNew?: boolean;
}

const initialVideoData: VideoItem[] = [
  { id: '1' }, { id: '2' }, { id: '3' },
  { id: '4' }, { id: '5' }, { id: '6' },
];

const AddVideos = () => {
  const { t } = useTranslation('onboarding');
  const [videos, setVideos] = useState<VideoItem[]>(initialVideoData);
  const [deletedVideoIds, setDeletedVideoIds] = useState<string[]>([]);

  const [updateProfileMedia, { isLoading }] = useUpdateProfileMediaMutation();

  const handleVideoUpload = (id: string, file: any) => {
    setVideos(prev => prev.map(v => v.id === id ? { ...v, source: file, isNew: true } : v));
  };

  const handleRemoveVideo = (id: string) => {
    const itemToRemove = videos.find(item => item.id === id);

    // If this was an existing image (not new), add to deleted list
    if (itemToRemove && !itemToRemove.isNew && itemToRemove.source) {
      setDeletedVideoIds(prev => [...prev, id]);
    }

    setVideos(prev => prev.map(v => v.id === id ? { id: v.id } : v));
  };

  const handlePrivacyChange = (id: string, privacy: string) => {
    setVideos(prev => prev.map(v => v.id === id ? { ...v, privacy } : v));
  };

  const handleAddMore = () => {
    const newItems: VideoItem[] = [];
    for (let i = 0; i < 3; i++) {
      const newId = videos.length + i + 1;
      newItems.push({ id: newId.toString(), isNew: true });
    }
    setVideos(prev => [...prev, ...newItems]);
  };

  const formatDataForBackend = () => {
    const selected = videos.filter(v => v.source && v.privacy);
    const formData = new FormData();

    selected.forEach((v, index) => {
      formData.append(`videos[${index}][privacy_type]`, (v.privacy || 'public').toLowerCase());
      formData.append(`videos[${index}][index]`, String(index + 1));

      if (v.isNew && v.source) {
        formData.append(`videos[${index}]`, {
          uri: v.source.uri,
          type: v.source.type || 'video/mp4',
          name: v.source.name || `video_${index}.mp4`,
        });
      } else {
        formData.append(`videos[${index}][video_id]`, v.id);
      }
    });

    if (deletedVideoIds.length) {
      formData.append('delete_video_ids', JSON.stringify(deletedVideoIds));
    }
    return formData;
  };

  const handleNext = async () => {
    const selectedCount = getSelectedCount();
    const hasDeletions = deletedVideoIds.length > 0;

    // Only call API if there are videos to upload or deletions to process
    if (selectedCount > 0 || hasDeletions) {
      const fd = formatDataForBackend();
      console.log('FormData parts:', (fd as any)._parts);

      const response = await updateProfileMedia(fd).unwrap();
      console.log('Update Profile Media Response:', response);

      if (response?.data?.status) {
        navigate('VoiceRecorder');
      }
    } else {
      // No videos to upload, proceed directly to next screen
      navigate('VoiceRecorder');
    }
  };

  const getSelectedCount = () => videos.filter(v => v.source).length;

  return (
    <AppWrapper scroll={false} contentContainerStyle={{ paddingTop: '2%' }}>
      <Header
        heading={t('addVideos.heading')}
        headingSize={28}
        subheading={t('addVideos.subheading')}
      />

      <FlatList
        data={videos}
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
              mediaType="video"
              onUpload={(file) => handleVideoUpload(item.id, file)}
              onRemove={() => handleRemoveVideo(item.id)}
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
        // disabled={getSelectedCount() === 0}
      />
    </AppWrapper>
  );
};

export default AddVideos;