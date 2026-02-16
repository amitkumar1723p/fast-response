// TechnicianWorkPhotoModal.js

import React, { useEffect, useRef, useState } from "react";
import {
    View,
    Text,
    Modal,
    Pressable,
    Animated,
    TouchableOpacity,
    Image,
    PermissionsAndroid,
    Platform,
    Alert
} from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";
import {
    launchCamera,
    launchImageLibrary
} from "react-native-image-picker";

const TechnicianWorkPhotoModal = ({
    visible,
    onClose,
    type,
    onFakeStatusChange
}) => {

    const [images, setImages] = useState([]);
    const translateY = useRef(new Animated.Value(400)).current;

    /**
     * Animate Modal Open
     */
    useEffect(() => {
        if (visible) {
            Animated.timing(translateY, {
                toValue: 0,
                duration: 250,
                useNativeDriver: true
            }).start();
        }
    }, [visible]);

    /**
     * Reset state when closed
     */
    useEffect(() => {
        if (!visible) {
            translateY.setValue(400);
            setImages([]);
        }
    }, [visible]);


    const requestPermission = async (permission) => {

        if (Platform.OS !== "android") return true;

        try {

            const result = await PermissionsAndroid.request(permission);

            if (result === PermissionsAndroid.RESULTS.GRANTED) {
                return true;
            }

            if (result === PermissionsAndroid.RESULTS.DENIED) {
                Alert.alert(
                    "Permission Required",
                    "This permission is required to continue."
                );
                return false;
            }

            if (result === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
                Alert.alert(
                    "Permission Blocked",
                    "Permission has been blocked. Please enable it from settings.",
                    [
                        { text: "Cancel", style: "cancel" },
                        {
                            text: "Open Settings",
                            onPress: () => Linking.openSettings()
                        }
                    ]
                );
                return false;
            }

            return false;

        } catch (error) {
            console.log("Permission error:", error);
            return false;
        }
    };



    /**
     * Open Camera
     */
    const openCamera = async () => {

        const granted = await requestPermission(
            PermissionsAndroid.PERMISSIONS.CAMERA
        );

        if (!granted) return;

        launchCamera(
            {
                mediaType: "photo",
                quality: 0.8,
                cameraType: "back",
            },
            (response) => {
                if (response.assets?.length > 0) {
                    setImages(response.assets);
                }
            }
        );
    };


    /**
     * Open Gallery
     */
    const openGallery = async () => {

        const permission =
            Platform.Version >= 33
                ? PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES
                : PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE;

        const granted = await requestPermission(permission);

        if (!granted) return;

        launchImageLibrary(
            {
                mediaType: "photo",
                selectionLimit: 5,
                quality: 0.8,
            },
            (response) => {
                if (response.assets?.length > 0) {
                    setImages(response.assets);
                }
            }
        );
    };


    /**
     * Close Modal
     */
    const closeModal = () => {
        Animated.timing(translateY, {
            toValue: 400,
            duration: 200,
            useNativeDriver: true
        }).start(() => onClose());
    };

    return (
        <Modal visible={visible} transparent animationType="fade">

            <Pressable
                onPress={closeModal}
                className="flex-1 bg-black/40 justify-end"
            >

                <Animated.View
                    style={{ transform: [{ translateY }] }}
                    className="bg-white rounded-t-[30px] px-5 pt-5 pb-8"
                >

                    {/* Handle */}
                    <View className="items-center mb-4">
                        <View className="w-14 h-[5px] bg-gray-300 rounded-full" />
                    </View>

                    {/* Title */}
                    <Text className="text-xl font-semibold mb-5">
                        {type === "dispatch"
                            ? "Upload Work Start Photo"
                            : "Upload Work Completion Photo"}
                    </Text>

                    {/* Image Preview */}
                    {/* <View className="w-full h-52 bg-gray-100 rounded-2xl items-center justify-center mb-4">

                        <View className="flex-row flex-wrap">
                            {images.length > 0 ? (
                                images.map((img, index) => (
                                    <Image
                                        key={index}
                                        source={{ uri: img.uri }}
                                        className="w-24 h-24 rounded-xl m-1"
                                        resizeMode="cover"
                                    />
                                ))
                            ) : (
                                <>
                                    <Ionicons
                                        name="camera-outline"
                                        size={40}
                                        color="#9CA3AF"
                                    />
                                    <Text className="text-gray-400 mt-2">
                                        No image selected
                                    </Text>
                                </>
                            )}
                        </View>


                    </View> */}
                    <View className="w-full mb-4">

  {images.length === 0 ? (

    // Empty State
    <View className="h-52 bg-gray-100 rounded-2xl items-center justify-center">
      <Ionicons
        name="camera-outline"
        size={40}
        color="#9CA3AF"
      />
      <Text className="text-gray-400 mt-2">
        No image selected
      </Text>
    </View>

  ) : images.length === 1 ? (

    // 🔥 Single Image Full Preview
    <Image
      source={{ uri: images[0].uri }}
      style={{
        width: "100%",
        height: 220,
        borderRadius: 16,
      }}
      resizeMode="cover"
    />

  ) : (

    // 🔥 Multiple Images Layout
    <View>

      {/* Main Big Image */}
      <Image
        source={{ uri: images[0].uri }}
        style={{
          width: "100%",
          height: 180,
          borderRadius: 16,
          marginBottom: 8,
        }}
        resizeMode="cover"
      />

      {/* Thumbnails Row */}
      <View className="flex-row">

        {images.slice(1, 5).map((img, index) => (
          <Image
            key={index}
            source={{ uri: img.uri }}
            style={{
              width: 70,
              height: 70,
              borderRadius: 12,
              marginRight: 8,
            }}
            resizeMode="cover"
          />
        ))}

        {/* If more than 4 images */}
        {images.length > 5 && (
          <View
            style={{
              width: 70,
              height: 70,
              borderRadius: 12,
              backgroundColor: "#00000080",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ color: "#fff", fontWeight: "bold" }}>
              +{images.length - 5}
            </Text>
          </View>
        )}

      </View>

    </View>

  )}

</View>


                    {/* Camera Button */}
                    <TouchableOpacity
                        onPress={openCamera}
                        className="bg-gray-200 py-3 rounded-xl items-center mb-3"
                    >
                        <Text className="text-gray-800 font-medium">
                            Take Photo
                        </Text>
                    </TouchableOpacity>

                    {/* Gallery Button */}
                    <TouchableOpacity
                        onPress={openGallery}
                        className="bg-gray-200 py-3 rounded-xl items-center mb-3"
                    >
                        <Text className="text-gray-800 font-medium">
                            Choose From Gallery
                        </Text>
                    </TouchableOpacity>

                    {/* Confirm Button */}
                    <TouchableOpacity
                        disabled={images.length === 0}
                        onPress={() => {
                            onFakeStatusChange(); // testing only
                            closeModal();
                        }}
                        className={`py-3 rounded-xl items-center ${images.length > 0 ? "bg-blue-600" : "bg-gray-400"
                            }`}
                    >
                        <Text className="text-white font-semibold">
                            Confirm & Continue
                        </Text>
                    </TouchableOpacity>

                </Animated.View>

            </Pressable>

        </Modal>
    );
};

export default TechnicianWorkPhotoModal;
