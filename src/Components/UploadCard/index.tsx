// import { Image, TouchableOpacity, View, ActivityIndicator } from 'react-native';
// import { styles } from './styles';
// import React, { useState } from 'react';
// import { vw } from '../../Utils/helpers';
// import CommonRadioButton from '../CommonRadioButton';
// import { images } from '../../Assets/Images';
// import ImagePicker from 'react-native-image-crop-picker';

// interface UploadCardProps {
//   source?: any;
//   visible?: boolean;
//   isPlaceholder?: boolean;
//   onUpload?: (imageSource: any) => void;
//   onRemove?: () => void;
//   onPrivacyChange?: (privacy: string) => void;
// }

// const UploadCard = ({
//   source,
//   visible,
//   isPlaceholder = false,
//   onUpload,
//   onRemove,
//   onPrivacyChange
// }: UploadCardProps) => {
//   const [selected, setSelected] = useState<string>('');
//   const [hasImage, setHasImage] = useState(!isPlaceholder);
//   const [uploading, setUploading] = useState(false);

//   const openGallery = async () => {
//     try {
//       setUploading(true);
//       const image = await ImagePicker.openPicker({
//         // width: 300,
//         // height: 400,
//         cropping: true,
//         compressImageQuality: 0.8,
//         mediaType: 'photo',
//         multiple: false,
//       });

//       handleImageSelected(image);
//     } catch (error: any) {
//       if (error?.code !== 'E_PICKER_CANCELLED') {
//         console.log('Error', 'Failed to pick image from gallery');
//       }
//     } finally {
//       setUploading(false);
//     }
//   };

//   const handleImageSelected = (image: any) => {
//     const imageSource = { uri: image.path };
//     setHasImage(true);
//     onUpload?.(imageSource);
//   };

//   const handlePrivacySelect = (value: string) => {
//     setSelected(value);
//     onPrivacyChange?.(value);
//   };

//   return (
//     <View style={{ marginHorizontal: vw }}>
//       <View style={[styles.container, !hasImage && { justifyContent: 'center', alignItems: 'center' }]}>
//         <TouchableOpacity
//           style={{ position: 'relative' }}
//           onPress={openGallery}
//           disabled={uploading}
//         >

//           {uploading ? (
//             <View style={[styles.image, styles.loadingContainer]}>
//               <ActivityIndicator size="small" color="#0000ff" />
//             </View>
//           ) : (
//             <Image
//               source={hasImage ? source : images.icons.plus}
//               style={[
//                 styles.image,
//                 !hasImage && styles.placeholderImage,
//               ]}
//             />
//           )}
//         </TouchableOpacity>
//       </View>

//       {hasImage && !uploading && (
//         <CommonRadioButton
//           options={['Public', 'Private']}
//           selected={selected}
//           onSelect={handlePrivacySelect}
//         />
//       )}
//     </View>
//   );
// };

// export default UploadCard;
import { Image, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import RadioButtonGroup from '../RadioButtonGroup';
import React, { useState } from 'react';
import { vw } from '../../Utils/helpers';
import CommonRadioButton from '../CommonRadioButton';
import { images } from '../../Assets/Images';

interface UploadCardProps {
  source: any;
  visible?: boolean;
}
const UploadCard = ({ source, visible }: UploadCardProps) => {
  const [selected, setSelected] = useState<string>('');

  return (
    <View style={{ marginHorizontal: vw }}>
      <View style={styles.container}>
        <TouchableOpacity style={{ position: 'relative' }}>
          {visible && <Image source={images.icons.bluecross} style={styles.cross} />}
          <Image source={source} style={styles.image} />
        </TouchableOpacity>
      </View>
      <CommonRadioButton
        options={['Public', 'Private']}
        selected={selected}
        onSelect={value => setSelected(value)}
      />
    </View>
  );
};
export default UploadCard;
