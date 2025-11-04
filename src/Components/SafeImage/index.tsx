import React from 'react';
import { Image, ImageProps, ImageSourcePropType } from 'react-native';
import { images } from '../../Assets/Images';

function normalizeSource(input: any): ImageSourcePropType {
  // Handle null/undefined
  if (!input || input === null || input === undefined) {
    return images.icons.man2;
  }
  
  // If already a number (require), return as-is
  if (typeof input === 'number') {
    return input;
  }
  
  // If string, convert to { uri }
  if (typeof input === 'string') {
    const trimmed = input.trim();
    if (trimmed && trimmed !== '') {
      return { uri: trimmed };
    }
    return images.icons.man2;
  }
  
  // If object
  if (typeof input === 'object') {
    // Already has uri property (valid format)
    if (input.uri && typeof input.uri === 'string' && input.uri.trim() !== '') {
      return input as ImageSourcePropType;
    }
    
    // Has path property (API response format)
    if (input.path && typeof input.path === 'string' && input.path.trim() !== '') {
      return { uri: input.path.trim() };
    }
    
    // Has url property
    if (input.url && typeof input.url === 'string' && input.url.trim() !== '') {
      return { uri: input.url.trim() };
    }
    
    // Has thumbnail property
    if (input.thumbnail && typeof input.thumbnail === 'string' && input.thumbnail.trim() !== '') {
      return { uri: input.thumbnail.trim() };
    }
    
    // Invalid object, return fallback
    return images.icons.man2;
  }
  
  // Fallback for any other type
  return images.icons.man2;
}

export default function SafeImage(props: ImageProps) {
  const { source, ...rest } = props;
  try {
    const safeSource = normalizeSource(source);
    return <Image source={safeSource} {...rest} />;
  } catch (error) {
    // Ultimate fallback if anything goes wrong
    return <Image source={images.icons.man2} {...rest} />;
  }
}
