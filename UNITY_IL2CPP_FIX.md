# Fixing Unity IL2CPP Crash Issue

## Problem
The Unity game crashes when you try to play it because the IL2CPP libraries (`libil2cpp.so`) are missing. This happened because the Unity project was built on Windows, and the IL2CPP build tool (`il2cpp.exe`) can only run on Windows.

## Solution Options

### Option 1: Build IL2CPP on Windows and Copy Libraries (Quickest)

If you have access to a Windows machine:

1. **On Windows:**
   - Navigate to your Unity project
   - Open Unity Editor
   - Build for Android (this will generate IL2CPP libraries)
   - Or run the Gradle build: `cd android && gradlew :unityLibrary:BuildIl2CppTask`

2. **Copy the libraries to macOS:**
   ```bash
   # On Windows, after building, copy these files:
   # From: unity/builds/android/unityLibrary/src/main/jniLibs/armeabi-v7a/libil2cpp.so
   # To:   [macOS path]/unity/builds/android/unityLibrary/src/main/jniLibs/armeabi-v7a/libil2cpp.so
   
   # From: unity/builds/android/unityLibrary/src/main/jniLibs/arm64-v8a/libil2cpp.so
   # To:   [macOS path]/unity/builds/android/unityLibrary/src/main/jniLibs/arm64-v8a/libil2cpp.so
   ```

3. **Rebuild the app:**
   ```bash
   yarn android
   ```

### Option 2: Rebuild from Unity on macOS (Recommended for Long-term)

1. **Install Unity on macOS:**
   - Download Unity Hub from https://unity.com/download
   - Install the same Unity version that was used for the Windows build
   - Check the Unity version in your project's `ProjectSettings/ProjectVersion.txt`

2. **Rebuild Unity project:**
   - Open the Unity project in Unity Editor on macOS
   - Go to `File > Build Settings > Android`
   - Click "Build" to rebuild the Android library
   - This will generate macOS-compatible IL2CPP build tools

3. **Rebuild the React Native app:**
   ```bash
   yarn android
   ```

## Verification

After applying either solution, verify the libraries exist:

```bash
ls -la unity/builds/android/unityLibrary/src/main/jniLibs/armeabi-v7a/libil2cpp.so
ls -la unity/builds/android/unityLibrary/src/main/jniLibs/arm64-v8a/libil2cpp.so
```

Both files should exist and be several MB in size.

## Why This Happened

- Unity's IL2CPP build tool is platform-specific
- Windows build generates `il2cpp.exe` (Windows executable)
- macOS needs a macOS-compatible il2cpp executable
- The IL2CPP libraries (`libil2cpp.so`) are platform-independent, but need to be built with the correct toolchain

## Current Status

✅ NDK path issue fixed
✅ Build configuration fixed  
❌ IL2CPP libraries missing (needs Windows build or macOS Unity rebuild)
