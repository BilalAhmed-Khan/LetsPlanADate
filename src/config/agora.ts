export const AGORA_APP_ID = '389a34572fae4b6a8a089b02287a90b6';

/**
 * IMPORTANT: Agora tokens are channel-specific!
 * 
 * When generating a temp token from Agora Console:
 * 1. Go to https://console.agora.io
 * 2. Select your project -> "Config" -> "Generate temp token"
 * 3. Enter the EXACT channel name you want to use (e.g., "test")
 * 4. Copy the token and paste it below
 * 5. Set AGORA_TOKEN_CHANNEL to the SAME channel name you used
 * 
 * Temp tokens expire after 24 hours. For production, use a token server.
 */

// The channel name the token was generated for (MUST match exactly)
export const AGORA_TOKEN_CHANNEL = 'dante';

// Temp token from Agora Console (regenerate if expired)
export const AGORA_TEMP_TOKEN = '007eJxTYFi4TSliybML/nrOb0Tnz9ezd2M95XlgVcFpo2WsZkzmE+0VGIwtLBONTUzNjdISU02SzBItEg0sLJMMjIwszBMtDZLMYpfrZjYEMjI01nmyMDJAIIjPypCSmFeSysAAAMHfHPo=';

// Call invitation timeout (in seconds)
export const CALL_TIMEOUT_SECONDS = 30;
