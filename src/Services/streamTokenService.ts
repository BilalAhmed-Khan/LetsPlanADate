/**
 * Stream Token Generation Service
 * 
 * This service handles Stream Video SDK token generation.
 * 
 * IMPORTANT: For production, implement server-side token generation for security.
 * See: https://getstream.io/video/docs/react-native/guides/client-auth/
 * 
 * For development, you can use Stream's token generator or implement
 * a backend endpoint that generates tokens securely.
 */

import { STREAM_API_KEY } from '../config/stream';

/**
 * Generate a Stream token for a user
 * 
 * @param userId - The user ID
 * @param userName - The user name (optional)
 * @returns Promise<string> - The Stream token
 * 
 * NOTE: This is a placeholder. You need to implement actual token generation:
 * 
 * Option 1 (Recommended for Production):
 * - Create a backend endpoint (e.g., POST /api/stream/token)
 * - Use Stream's server-side SDK to generate tokens
 * - Call this endpoint from your React Native app
 * 
 * Option 2 (Development Only):
 * - Use Stream's token generator tool
 * - Or implement client-side token generation using Stream's JWT library
 */
export const generateStreamToken = async (
  userId: string,
  userName?: string,
): Promise<string> => {
  // TODO: Implement token generation
  // 
  // Example implementation (you'll need to adapt this to your backend):
  // 
  // try {
  //   const response = await fetch('YOUR_BACKEND_URL/api/stream/token', {
  //     method: 'POST',
  //     headers: {
  //       'Content-Type': 'application/json',
  //       'Authorization': `Bearer ${userAuthToken}`, // Your app's auth token
  //     },
  //     body: JSON.stringify({
  //       userId,
  //       userName,
  //     }),
  //   });
  //   
  //   const data = await response.json();
  //   return data.token;
  // } catch (error) {
  //   console.error('Error generating Stream token:', error);
  //   throw error;
  // }

  // For now, return empty string - Stream SDK may handle this differently
  // based on your authentication setup
  throw new Error(
    'Stream token generation not implemented. Please implement generateStreamToken in src/Services/streamTokenService.ts',
  );
};

/**
 * Check if Stream is properly configured
 */
export const isStreamConfigured = (): boolean => {
  return (
    !!STREAM_API_KEY && STREAM_API_KEY !== '7xg94t7kraj4'
  );
};
