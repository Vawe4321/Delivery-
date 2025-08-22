import { useState } from 'react';
import { Alert, Platform, PermissionsAndroid } from 'react-native';
import { launchCamera, ImagePickerResponse, CameraOptions } from 'react-native-image-picker';

interface UseAndroidImagePickerReturn {
  selectedImage: string | null;
  pickImage: () => Promise<void>;
  clearImage: () => void;
}

const useAndroidImagePicker = (): UseAndroidImagePickerReturn => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const requestCameraPermission = async (): Promise<boolean> => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'Camera Permission',
          message: 'This app needs access to your camera to take profile pictures.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn(err);
      return false;
    }
  };

  const pickImage = async (): Promise<void> => {
    if (Platform.OS !== 'android') {
      Alert.alert('Error', 'Camera feature is only available on Android devices.');
      return;
    }

    const hasPermission = await requestCameraPermission();
    if (!hasPermission) {
      Alert.alert('Permission Denied', 'Camera permission is required to take a photo.');
      return;
    }

    const options: CameraOptions = {
      mediaType: 'photo',
      includeBase64: false,
      maxHeight: 2000,
      maxWidth: 2000,
      quality: 0.8,
      saveToPhotos: false,
    };

    try {
      const result: ImagePickerResponse = await launchCamera(options);
      
      if (result.didCancel) {
        return;
      }

      if (result.errorCode) {
        Alert.alert('Error', `Camera error: ${result.errorMessage}`);
        return;
      }

      if (result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        if (asset.uri) {
          setSelectedImage(asset.uri);
        }
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to open camera. Please try again.');
    }
  };

  const clearImage = (): void => {
    setSelectedImage(null);
  };

  return {
    selectedImage,
    pickImage,
    clearImage,
  };
};

export default useAndroidImagePicker; 