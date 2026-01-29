package com.blitzapp.letsplanadate;

import android.media.MediaPlayer;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.content.Context;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Promise;

public class RingtoneModule extends ReactContextBaseJavaModule {
    private static ReactApplicationContext reactContext;
    private MediaPlayer mediaPlayer;
    private Vibrator vibrator;
    private boolean isRinging = false;

    RingtoneModule(ReactApplicationContext context) {
        super(context);
        reactContext = context;
        vibrator = (Vibrator) context.getSystemService(Context.VIBRATOR_SERVICE);
    }

    @Override
    public String getName() {
        return "RingtoneModule";
    }

    @ReactMethod
    public void startRinging(Promise promise) {
        try {
            // Stop any existing ringtone first
            stopRinging(null);

            // Get the default ringtone URI
            Uri ringtoneUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE);
            
            // If no ringtone is set, use notification sound as fallback
            if (ringtoneUri == null) {
                ringtoneUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
            }

            if (ringtoneUri != null) {
                mediaPlayer = MediaPlayer.create(reactContext, ringtoneUri);
                if (mediaPlayer != null) {
                    mediaPlayer.setLooping(true);
                    mediaPlayer.start();
                    isRinging = true;
                    
                    // Start vibration pattern
                    startVibration();
                    
                    promise.resolve(true);
                    return;
                }
            }
            
            promise.reject("NO_RINGTONE", "No ringtone available on device");
        } catch (Exception e) {
            promise.reject("ERROR", "Failed to start ringtone: " + e.getMessage());
        }
    }

    @ReactMethod
    public void stopRinging(Promise promise) {
        try {
            if (mediaPlayer != null && isRinging) {
                if (mediaPlayer.isPlaying()) {
                    mediaPlayer.stop();
                }
                mediaPlayer.release();
                mediaPlayer = null;
                isRinging = false;
            }
            
            // Stop vibration
            if (vibrator != null && vibrator.hasVibrator()) {
                vibrator.cancel();
            }
            
            if (promise != null) {
                promise.resolve(true);
            }
        } catch (Exception e) {
            if (promise != null) {
                promise.reject("ERROR", "Failed to stop ringtone: " + e.getMessage());
            }
        }
    }

    private void startVibration() {
        if (vibrator == null || !vibrator.hasVibrator()) {
            return;
        }

        // Create vibration pattern: vibrate for 300ms, pause for 500ms, repeat
        long[] pattern = {0, 300, 500};
        
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            VibrationEffect vibrationEffect = VibrationEffect.createWaveform(pattern, 0);
            vibrator.vibrate(vibrationEffect);
        } else {
            vibrator.vibrate(pattern, 0);
        }
    }
}
