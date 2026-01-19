#!/bin/bash

# Script to help build IL2CPP on macOS
# This script checks for Unity installation and helps build IL2CPP libraries

echo "Checking for Unity installation..."

# Check for Unity Hub
UNITY_HUB_PATH="$HOME/Library/Application Support/Unity Hub"
if [ -d "$UNITY_HUB_PATH" ]; then
    echo "✓ Unity Hub found"
else
    echo "✗ Unity Hub not found"
fi

# Check for Unity installations
UNITY_INSTALLS=$(find /Applications -name "Unity.app" -type d 2>/dev/null)
if [ -n "$UNITY_INSTALLS" ]; then
    echo "✓ Unity installations found:"
    echo "$UNITY_INSTALLS"
else
    echo "✗ No Unity installations found in /Applications"
    echo ""
    echo "To build IL2CPP on macOS, you need to:"
    echo "1. Install Unity Hub from https://unity.com/download"
    echo "2. Install Unity Editor (same version used for Windows build)"
    echo "3. Open the Unity project and rebuild for Android"
    echo ""
    echo "Alternatively, build IL2CPP on Windows and copy the libraries (see build-il2cpp-windows.md)"
fi

# Check if IL2CPP libraries already exist
UNITY_LIB_PATH="unity/builds/android/unityLibrary/src/main/jniLibs"
if [ -f "$UNITY_LIB_PATH/armeabi-v7a/libil2cpp.so" ] && [ -f "$UNITY_LIB_PATH/arm64-v8a/libil2cpp.so" ]; then
    echo ""
    echo "✓ IL2CPP libraries found!"
    echo "  - armeabi-v7a/libil2cpp.so"
    echo "  - arm64-v8a/libil2cpp.so"
    exit 0
else
    echo ""
    echo "✗ IL2CPP libraries missing:"
    [ ! -f "$UNITY_LIB_PATH/armeabi-v7a/libil2cpp.so" ] && echo "  - Missing: armeabi-v7a/libil2cpp.so"
    [ ! -f "$UNITY_LIB_PATH/arm64-v8a/libil2cpp.so" ] && echo "  - Missing: arm64-v8a/libil2cpp.so"
    exit 1
fi
