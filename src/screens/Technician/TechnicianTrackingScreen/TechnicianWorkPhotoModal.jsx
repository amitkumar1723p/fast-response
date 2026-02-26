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
import Video from "react-native-video";
import { ScrollView } from "react-native";
import { useWorkStartUploadPhotoMutation } from "../../../redux/api/technicaianApi";
import useHandleMutation from "../../../hooks/useHandleMutation";
import { createThumbnail } from "react-native-create-thumbnail";
const TechnicianWorkPhotoModal = ({
    visible,
    onClose,
    type,
    onFakeStatusChange,
    setCurrentStatus,
    workId
}) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [images, setImages] = useState([]);

    const translateY = useRef(new Animated.Value(400)).current;
    const [workStartUploadPhoto] = useWorkStartUploadPhotoMutation();
    const { handleMutation, Loading } = useHandleMutation();
    const calculateSize = (fileSize) => {

        const sizeMB = fileSize / (1024 * 1024);
        const sizeKB = fileSize / 1024;

        console.log("📦 File Size:");
        console.log("KB:", sizeKB.toFixed(2));
        console.log("MB:", sizeMB.toFixed(2));

    };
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
        if (!visible) {
            translateY.setValue(400);
            setImages([]);
            setActiveIndex(0);
        }
    }, [visible]);





    const removeMedia = (index) => {
        const updated = images.filter((_, i) => i !== index);
        setImages(updated);

        if (activeIndex >= updated.length) {
            setActiveIndex(updated.length - 1);
        }
    };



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
                    addMedia(response.assets);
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
                    addMedia(response.assets);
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
                videoQuality: "medium",
                durationLimit: 60, // 60 sec max
            },
            (response) => {
                if (response.assets?.length > 0) {
                    addMedia(response.assets);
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
                selectionLimit: 5,
            },
            (response) => {
                if (response.didCancel) return;

                if (response.assets?.length > 0) {
                    addMedia(response.assets);
                }
            }
        );
    };
    /**
     * 🎥 Record Video
     */


    //  Video Section  ============= end

    /**
     * 🔥 Add Media With Thumbnail (Max 5 items total)
     */
    //    console.log(images[0] ,"images uplod data ")
    const sizeInMB = images[0]?.fileSize / (1024 * 1024);
    console.log("Video Size:", sizeInMB.toFixed(2), "MB");
    const addMedia = async (assets) => {

        if (!assets?.length) return;

        const updatedList = [...images];

        for (let item of assets) {

            // 🚫 Limit total 5
            if (updatedList.length >= 5) {
                Alert.alert("Limit Reached", "You can upload maximum 5 items.");
                break;
            }

            let thumbnail = null;

            // 🎬 If Video → Generate Thumbnail
            if (item.type?.includes("video")) {
                try {
                    const thumb = await createThumbnail({
                        url: item?.uri,
                        timeStamp: 1000,
                    });

                    thumbnail = thumb.path;
                } catch (e) {
                    console.log("Thumbnail error:", e);
                }
            }

            updatedList.push({
                ...item,
                thumbnail,   // null for image
            });
        }

        setImages(updatedList);
    };


    //     const uploadWorkStartMedia = async () => {

    //         if (images.length === 0) return;

    //         const formData = new FormData();

    //         formData.append("workId", workId);

    //         // 🔥 Loop all media (future ready)
    //         images.forEach((file, index) => {

    //             // 📦 SIZE SHOW
    //             const sizeMB = file.fileSize / (1024 * 1024);
    //             console.log(`📦 File ${index + 1}`);
    //             console.log("Type:", file.type);

    //               console.log("Size MB:", sizeMB.toFixed(2));
    //    console.log(file ,"file")
    //             formData.append("beforephoto", {
    //                 uri: file.uri,
    //                 type: file.type,
    //                 name: file.fileName || `upload_${index}.${file.type.split("/")[1]}`
    //             });

    //         });

    //         try {

    //             await handleMutation({
    //                 apiFunc: workStartUploadPhoto,
    //                 params: formData
    //             });

    //             console.log("✅ All Media Uploaded");

    //             setCurrentStatus('inprogress')


    //         } catch (e) {
    //             console.log("❌ Upload Failed", e);
    //         }

    //     };






    const uploadWorkStartMedia = async () => {
        const formData = new FormData();
        formData.append("name", "amit");
        formData.append("phone", "amit");
        formData.append("role", "child");
        formData.append("gender", "male" || "");
        formData.append("email", "amitkumar123@gmail.com");

        let userProfilePhoto = images[0]?.uri
        // only if user selected image
        if (userProfilePhoto) {
            const file = images[0];

            formData.append("profilePhoto", {
                uri: file.uri,
                type: file.type,
                name: file.fileName || `upload.${file.type?.split("/")[1] || "jpg"}`
            });



        }

        let res = await handleMutation({
            apiFunc: workStartUploadPhoto,
            params: formData
        });
        console.log(res, "res")

        // let res = await handleMutation({
        //   apiFunc: completeProfile,
        //   params: formData,
        // });



        // if (res.status) {
        //   if (res.AuthenticationToken) {
        //     await saveAuth({ accessToken: res.AuthenticationToken, refreshToken: res.refreshToken, user: res.user });
        //   }
        // }



    };




    return (
        <Modal visible={visible} transparent animationType="fade">

            <Pressable
                // onPress={closeModal}
                className="flex-1 bg-black/40 justify-end"
            >
                {/* 🔥 TOP HEADER WITH CLOSE BUTTON */}

                <Animated.View
                    style={{ transform: [{ translateY }] }}
                    className="bg-white rounded-t-[30px] px-5 pt-5 pb-8"
                >

                    <View className="flex-row justify-between items-center mb-4">


                        <TouchableOpacity
                            onPress={closeModal}
                            style={{
                                position: "absolute",
                                right: 0,
                                top: -5,
                                padding: 8,
                            }}
                        >
                            <Ionicons name="close" size={22} color="#111" />
                        </TouchableOpacity>
                    </View>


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


                    <View className="w-full mb-4">

                        {images.length === 0 && (
                            <View className="h-52 bg-gray-100 rounded-2xl items-center justify-center">
                                <Ionicons name="image-outline" size={40} color="#9CA3AF" />
                                <Text className="text-gray-400 mt-2">
                                    Upload work proof (Photos or Video)
                                </Text>
                            </View>
                        )}

                        {images.length > 0 && (
                            <>
                                {/* 🔥 MAIN ACTIVE PREVIEW */}
                                <View
                                    style={{
                                        position: "relative",
                                        width: "100%",
                                        height: 230,
                                        borderRadius: 16,
                                        overflow: "hidden", // 🔥 THIS FIXES OVERFLOW
                                        backgroundColor: "#000",
                                    }}
                                >

                                    {images[activeIndex]?.type?.includes("video") ? (
                                        <Video
                                            source={{ uri: images[activeIndex]?.uri }}
                                            style={{
                                                width: "100%",
                                                height: "100%",
                                            }}
                                            controls
                                            resizeMode="contain"
                                        />
                                    ) : (
                                        <Image
                                            source={{ uri: images[activeIndex]?.uri }}
                                            style={{
                                                width: "100%",
                                                height: "100%",
                                            }}
                                            resizeMode="contain"
                                        />
                                    )}

                                    {/* ❌ Remove Button */}
                                    <TouchableOpacity
                                        onPress={() => removeMedia(activeIndex)}
                                        style={{
                                            position: "absolute",
                                            top: 10,
                                            right: 10,
                                            backgroundColor: "rgba(0,0,0,0.6)",
                                            borderRadius: 20,
                                            padding: 6,
                                        }}
                                    >
                                        <Ionicons name="close" size={18} color="#fff" />
                                    </TouchableOpacity>

                                </View>


                                {/* 🔥 HORIZONTAL CAROUSEL */}
                                {/* <ScrollView
                                    horizontal
                                    showsHorizontalScrollIndicator={false}
                                    style={{ marginTop: 12 }}
                                >
                                    {images.map((item, index) => {

                                        const isActive = index === activeIndex;
                                        const isVideo = item.type?.includes("video");

                                        return (
                                            <TouchableOpacity
                                                key={index}
                                                onPress={() => setActiveIndex(index)}
                                                style={{
                                                    marginRight: 10,
                                                    borderWidth: isActive ? 2 : 0,
                                                    borderColor: "#2563EB",
                                                    borderRadius: 12,
                                                }}
                                            >


                                                {isVideo ? (
                                                    <View
                                                        style={{
                                                            width: 70,
                                                            height: 70,
                                                            borderRadius: 12,
                                                            backgroundColor: "#000",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                        }}
                                                    >
                                                        <Ionicons name="play" size={24} color="#fff" />
                                                    </View>
                                                ) : (
                                                    <Image
                                                        source={{ uri: item?.uri }}
                                                        style={{
                                                            width: 70,
                                                            height: 70,
                                                            borderRadius: 12,
                                                        }}
                                                    />
                                                )}
                                            </TouchableOpacity>
                                        );
                                    })}
                                </ScrollView> */}
                                <ScrollView
                                    horizontal
                                    showsHorizontalScrollIndicator={false}
                                    style={{ marginTop: 12 }}
                                >
                                    {images.map((item, index) => {

                                        const isActive = index === activeIndex;
                                        const isVideo = item.type?.includes("video");

                                        return (
                                            <TouchableOpacity
                                                key={index}
                                                onPress={() => setActiveIndex(index)}
                                                style={{
                                                    marginRight: 10,
                                                    borderWidth: isActive ? 2 : 0,
                                                    borderColor: "#2563EB",
                                                    borderRadius: 12,
                                                    overflow: "hidden",
                                                }}
                                            >

                                                {/* 🔥 REAL THUMBNAIL IMAGE */}
                                                <Image
                                                    source={{
                                                        uri: isVideo
                                                            ? item.thumbnail || item?.uri   // video thumbnail if exists
                                                            : item?.uri
                                                    }}
                                                    style={{
                                                        width: 70,
                                                        height: 70,
                                                    }}
                                                    resizeMode="cover"
                                                />

                                                {/* 🎬 PLAY ICON OVERLAY FOR VIDEO */}
                                                {isVideo && (
                                                    <View
                                                        style={{
                                                            position: "absolute",
                                                            top: 0,
                                                            left: 0,
                                                            right: 0,
                                                            bottom: 0,
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                            backgroundColor: "rgba(0,0,0,0.3)",
                                                        }}
                                                    >
                                                        <Ionicons name="play-circle" size={22} color="#fff" />
                                                    </View>
                                                )}

                                            </TouchableOpacity>
                                        );
                                    })}
                                </ScrollView>

                            </>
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
                        disabled={images.length === 0 || Loading}
                        onPress={uploadWorkStartMedia}
                        className={`py-3 rounded-xl items-center
    ${images.length > 0 ? "bg-blue-600" : "bg-gray-400"}`}
                    >
                        <Text className="text-white font-semibold">
                            {Loading ? "Uploading..." : "Confirm & Continue"}
                        </Text>
                    </TouchableOpacity>
                </Animated.View>

            </Pressable>

        </Modal>
    );
};

export default TechnicianWorkPhotoModal;
