# Building IL2CPP Libraries on Windows

If you have access to a Windows machine with Unity installed, you can build the IL2CPP libraries there and copy them to your macOS project.

## Steps:

1. **On Windows machine:**
   - Open the Unity project in Unity Editor
   - Go to `File > Build Settings > Android`
   - Make sure the same build settings are used
   - Build the project (this will generate IL2CPP libraries)

2. **Copy the IL2CPP libraries:**
   After building on Windows, copy these files to your macOS project:
   
   From Windows build:
   - `unity/builds/android/unityLibrary/src/main/jniLibs/armeabi-v7a/libil2cpp.so`
   - `unity/builds/android/unityLibrary/src/main/jniLibs/arm64-v8a/libil2cpp.so`
   
   To macOS project:
   - `/Users/shahzaibkhan/Documents/work/LetsPlanADate/unity/builds/android/unityLibrary/src/main/jniLibs/armeabi-v7a/libil2cpp.so`
   - `/Users/shahzaibkhan/Documents/work/LetsPlanADate/unity/builds/android/unityLibrary/src/main/jniLibs/arm64-v8a/libil2cpp.so`

3. **Rebuild the Android app:**
   ```bash
   cd /Users/shahzaibkhan/Documents/work/LetsPlanADate
   yarn android
   ```
