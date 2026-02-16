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
    Alert,
    Linking
} from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";
import {
    launchCamera,
    launchImageLibrary
} from "react-native-image-picker";
import { checkAndRequestCameraPermission } from "./cameraPermission";

const TechnicianWorkPhotoModal = ({
    visible,
    onClose,
    type,
    onFakeStatusChange
}) => {

    const [images, setImages] = useState([]);
      console.log(images ,"images")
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







    /**
     * Open Camera
     */
    const openCamera = async () => {
        const granted = await checkAndRequestCameraPermission();
        if (!granted) return;






        launchCamera(
            {
                mediaType: "photo",
                quality: 0.8,
                cameraType: "back",
            },
            (response) => {
                if (response.assets?.length > 0) {
                    setImages(prev => [...prev, ...response.assets]);
                }
            }
        );
    };


    /**
     * Open Gallery
     */
    const openGallery = async () => {

        launchImageLibrary(
            {
                mediaType: "photo",
                selectionLimit: 5,
            },
            (response) => {
                if (response.didCancel) return;

                if (response.assets?.length > 0) {
                    setImages(prev => [...prev, ...response.assets]);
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




    //  Video Section  ============= start

    /**
  * 🎥 Record Video
  */
    const recordVideo = async () => {

        const granted = await checkAndRequestCameraPermission();
        if (!granted) return;

        launchCamera(
            {
                mediaType: "video",
                videoQuality: "high",
                durationLimit: 60, // 60 sec max
            },
            (response) => {
                if (response.assets?.length > 0) {
                    setImages(prev => [...prev, ...response.assets]);
                }
            }
        );
    };


    /**
     * 🎬 Choose Video From Gallery
     */
    // const chooseVideo = async () => {

    //     const permission =
    //         Platform.Version >= 33
    //             ? PermissionsAndroid.PERMISSIONS.READ_MEDIA_VIDEO
    //             : PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE;

    //     const granted = await requestPermission(permission);

    //     if (!granted) return;

    //     launchImageLibrary(
    //         {
    //             mediaType: "video",
    //             selectionLimit: 1,
    //         },
    //         (response) => {
    //             if (response.assets?.length > 0) {
    //                 setImages(prev => [...prev, ...response.assets]);
    //             }
    //         }
    //     );
    // };
    /**
     * 🎬 Choose Video From Gallery
     * No manual permission required for Android 13+
     */
    const chooseVideo = async () => {

        launchImageLibrary(
            {
                mediaType: "video",
                selectionLimit: 1,
            },
            (response) => {
                if (response.didCancel) return;

                if (response.assets?.length > 0) {
                    setImages(prev => [...prev, ...response.assets]);
                }
            }
        );
    };
    /**
     * 🎥 Record Video
     */


    //  Video Section  ============= end 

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

                            <View className="h-52 bg-gray-100 rounded-2xl items-center justify-center">
                                <Ionicons
                                    name="camera-outline"
                                    size={40}
                                    color="#9CA3AF"
                                />
                                <Text className="text-gray-400 mt-2">
                                    No media selected
                                </Text>
                            </View>

                        ) : images.length === 1 ? (

                            // 🔥 Single Item
                            images[0].type?.includes("video") ? (

                                <View
                                    style={{
                                        width: "100%",
                                        height: 220,
                                        borderRadius: 16,
                                        backgroundColor: "#000",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    <Ionicons name="play-circle" size={60} color="#fff" />
                                    <Text style={{ color: "#fff", marginTop: 8 }}>
                                        Video Selected
                                    </Text>
                                </View>

                            ) : (

                                <Image
                                    source={{ uri: images[0].uri }}
                                    style={{
                                        width: "100%",
                                        height: 220,
                                        borderRadius: 16,
                                    }}
                                    resizeMode="cover"
                                />

                            )

                        ) : (

                            // 🔥 Multiple Items
                            <View>

                                {/* Main Big Preview */}
                                {images[0].type?.includes("video") ? (
                                    <View
                                        style={{
                                            width: "100%",
                                            height: 180,
                                            borderRadius: 16,
                                            backgroundColor: "#000",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            marginBottom: 8,
                                        }}
                                    >
                                        <Ionicons name="play-circle" size={50} color="#fff" />
                                        <Text style={{ color: "#fff", fontSize: 12 }}>
                                            Video
                                        </Text>
                                    </View>
                                ) : (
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
                                )}

                                {/* Thumbnails */}
                                <View className="flex-row">
                                    {images.slice(1, 5).map((item, index) => {

                                        const isVideo = item.type?.includes("video");

                                        return isVideo ? (
                                            <View
                                                key={index}
                                                style={{
                                                    width: 70,
                                                    height: 70,
                                                    borderRadius: 12,
                                                    backgroundColor: "#000",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    marginRight: 8,
                                                }}
                                            >
                                                <Ionicons name="play-circle" size={24} color="#fff" />
                                            </View>
                                        ) : (
                                            <Image
                                                key={index}
                                                source={{ uri: item.uri }}
                                                style={{
                                                    width: 70,
                                                    height: 70,
                                                    borderRadius: 12,
                                                    marginRight: 8,
                                                }}
                                                resizeMode="cover"
                                            />
                                        );

                                    })}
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
                    {/* Record Video */}
                    <TouchableOpacity
                        onPress={recordVideo}
                        className="bg-gray-200 py-3 rounded-xl items-center mb-3"
                    >
                        <Text className="text-gray-800 font-medium">
                            Record Video
                        </Text>
                    </TouchableOpacity>

                    {/* Choose Video */}
                    <TouchableOpacity
                        onPress={chooseVideo}
                        className="bg-gray-200 py-3 rounded-xl items-center mb-3"
                    >
                        <Text className="text-gray-800 font-medium">
                            Choose Video From Gallery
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
