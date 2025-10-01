// import React, { useState } from 'react';
// import { FlatList, View } from 'react-native';
// import Header from '../../Components/Header';
// import UploadCard from '../../Components/UploadCard';
// import AppWrapper from '../../Components/Wrappers/Appwrapper';
// import { vw } from '../../Utils/helpers';
// import { AddMore } from '../../Components/AddMore';
// import Button from '../../Components/Button';
// import { navigate } from '../../Utils/navigation';

// interface ImageItem {
//   id: string;
//   source?: any;
//   privacy?: string;
// }

// const initialImageData: ImageItem[] = [
//   { id: '1' },
//   { id: '2' },
//   { id: '3' },
//   { id: '4' },
//   { id: '5' },
//   { id: '6' },
// ];

// const RecentPictures = () => {
//   const [images, setImages] = useState<ImageItem[]>(initialImageData);

//   const handleImageUpload = (id: string, imageSource: any) => {
//     const updatedImages = images.map(item =>
//       item.id === id ? { ...item, source: imageSource } : item
//     );
//     setImages(updatedImages);
//   };

//   const handleRemoveImage = (id: string) => {
//     const updatedImages = images.map(item =>
//       item.id === id ? { id: item.id } : item
//     );
//     setImages(updatedImages);
//   };

//   const handlePrivacyChange = (id: string, privacy: string) => {
//     const updatedImages = images.map(item =>
//       item.id === id ? { ...item, privacy } : item
//     );
//     setImages(updatedImages);
//   };

//   const handleAddMore = () => {
//     const emptySlots = images.filter(img => !img.source);
//     if (emptySlots.length === 0) {
//       console.log('Maximum reached', 'All image slots are filled');
//       return;
//     }
//     console.log('Add More', 'Tap on an empty slot to add an image');
//   };

//   const handleNext = () => {
//     const selectedImages = images.filter(img => img.source);
//     if (selectedImages.length === 0) {
//       console.log('No Images', 'Please add at least one image before proceeding');
//       return;
//     }

//     // You can also check if all images have privacy settings
//     const imagesWithoutPrivacy = selectedImages.filter(img => !img.privacy);
//     if (imagesWithoutPrivacy.length > 0) {
//       console.log('Privacy Settings', 'Please set privacy for all images');
//       return;
//     }

//     console.log(images);
//     return


//     navigate('AddVideos');
//   };

//   const getSelectedCount = () => {
//     return images.filter(img => img.source).length;
//   };

//   return (
//     <AppWrapper scroll={false} contentContainerStyle={{ paddingTop: '2%' }}>
//       <Header
//         heading="Add Your Recent Pictures"
//         headingSize={28}
//         subheading="These images will be visible on your profile"
//       />

//       <FlatList
//         data={images}
//         keyExtractor={item => item.id}
//         numColumns={3}
//         contentContainerStyle={{ paddingHorizontal: vw }}
//         columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: 20 }}
//         renderItem={({ item }) => (
//           <View style={{ width: '33%' }}>
//             <UploadCard
//               source={item.source}
//               visible={!!item.source}
//               isPlaceholder={!item.source}
//               onUpload={(imageSource) => handleImageUpload(item.id, imageSource)}
//               onRemove={() => handleRemoveImage(item.id)}
//               onPrivacyChange={(privacy) => handlePrivacyChange(item.id, privacy)}
//             />
//           </View>
//         )}
//       />

//       <View style={{ alignSelf: 'flex-start' }}>
//         <AddMore onPress={handleAddMore} />
//       </View>

//       <Button
//         text={`Next`}
//         onPress={handleNext}
//         style={{ marginTop: '10%' }}
//         disabled={getSelectedCount() === 0}
//       />
//     </AppWrapper>
//   );
// };

// export default RecentPictures;

import React from 'react';
import { FlatList, View } from 'react-native';
import { images } from '../../Assets/Images';
import Header from '../../Components/Header';
import UploadCard from '../../Components/UploadCard';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { vh, vw } from '../../Utils/helpers';
import { AddMore } from '../../Components/AddMore';
import Button from '../../Components/Button';
import { navigate } from '../../Utils/navigation';

const imageData = [
  { id: '1', source: images.icons.plus },
  { id: '2', source: images.icons.plus },
  { id: '3', source: images.icons.plus },
  { id: '4', source: images.icons.plus },
  { id: '5', source: images.icons.plus },
  { id: '6', source: images.icons.plus },
];

const RecentPictures = () => {
  return (
    <AppWrapper scroll={false} contentContainerStyle={{ paddingTop: '2%' }}>
      <Header
        heading="Add Your Recent Pictures"
        headingSize={28}
        subheading="These images will be visible on your profile"
      />

      <FlatList
        data={imageData}
        keyExtractor={item => item.id}
        numColumns={3}
        contentContainerStyle={{ paddingHorizontal: vw }}
        columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: 20 }}
        renderItem={({ item }) => (
          <View style={{ width: '33%' }}>
            <UploadCard source={item.source} />
          </View>
        )}
      />
      <View style={{ alignSelf: 'flex-start' }}>
        <AddMore onPress={() => { }} />
      </View>
      <Button
        text="Next"
        onPress={() => {
          navigate('AddVideos');
        }}
        style={{ marginTop: '10%' }}
      />
    </AppWrapper>
  );
};

export default RecentPictures;
