// import './global.css';
// import { View, Text, Alert, StatusBar } from 'react-native';
// import { Provider } from 'react-redux';
// import { store } from './src/redux/store';
// import RootNavigator from './src/navigation/RootNavigator';
// import CustomToastStack from './src/components/Tost/CustomToastStack';
// import getFcmToken from './src/services/fcm'
// import { useEffect } from 'react';

// import CheckStore from './src/components/CheckStore'
// import { searchFailed, searchStarted, searchSuccess } from "./src/redux/slices/searchSlice";
// // ./../redux/slices/searchSlice
// import { useSelector } from "react-redux";
// import { registerForegroundHandler } from "./src/services/foregroundHandler";
// import { getUser } from './src/utils/authStorage';
// import { registerForegroundNotificationActions } from "./src/services/notificationActionHandler";

// export default function App() {




//   const apiCache = useSelector((state) => state.api.queries);

//   useEffect(() => {
//     console.log(getUser(), "getUser()")
//     console.log("🧠 RTK QUERY CACHE:", apiCache);
//   }, [apiCache]);



//   useEffect(() => {


//     registerForegroundHandler();
//     registerForegroundNotificationActions()

//   }, []);




//   return (
//     <>

//       <RootNavigator />
//       <CustomToastStack />

//     </>
//   );
// }
import React, { useState } from "react";
import { View, Button, Image, Alert } from "react-native";
import { launchImageLibrary, launchCamera } from "react-native-image-picker";
import ReactNativeBlobUtil from 'react-native-blob-util';
export default function App() {

  const [image, setImage] = useState(null);

  // 📁 Gallery Picker
  const pickImage = () => {
    launchImageLibrary({ mediaType: "photo" }, res => {
      if (res.didCancel) return;

      if (res.assets?.length > 0) {
        console.log("GALLERY IMAGE:", res.assets[0]);
        setImage(res.assets[0]);
      }
    });
  };

  // 📸 Live Camera Capture
  const captureImage = () => {
    launchCamera(
      {
        mediaType: "photo",
        cameraType: "back",
        quality: 0.8,
        saveToPhotos: false,
      },
      res => {
        if (res.didCancel) return;

        if (res.assets?.length > 0) {
          console.log("CAMERA IMAGE:", res.assets[0]);
          setImage(res.assets[0]);
        }
      }
    );
  };

  // 🚀 Upload Function
  // const uploadImage = async () => {

  //   if (!image) {
  //     Alert.alert("Pick or Capture image first");
  //     return;
  //   }
  //   let myHader = new Headers()
  //   myHader.append("Content-Type", 'multipart/form-data')
  //   const formData = new FormData();

  //   formData.append("beforephoto", {
  //     uri: image.uri,
  //     type: image.type || "image/jpeg",
  //     name: image.fileName || `photo_${Date.now()}.jpg`,
  //   });

  //   try {

  //     const res = await fetch(
  //       // "https://c858-2401-4900-8842-575f-1530-e15d-dffe-4301.ngrok-free.app/api/work/start",
  //       'https://react-native-pz5p.onrender.com/api/work/start',
  //       {
  //         method: "POST",
  //         headers: myHader,

  //         body: formData,     // ❌ NO HEADERS HERE
  //       }
  //     );

  //     const data = await res.text();
  //     console.log("✅ UPLOAD RESPONSE:", data);
  //     Alert.alert("Upload Done");

  //   } catch (e) {
  //     Alert.alert(e?.message, "Error")
  //     console.log("❌ UPLOAD ERROR:", e);
  //     Alert.alert("Upload Failed");
  //   }
  // };

  const uploadImage = async () => {

    if (!image) {
      Alert.alert("Pick or Capture image first");
      return;
    }

    let path = image.uri;
    console.log(image, "ReactNativeBlobUtil")
    if (path.startsWith("content://")) {
      const stat = await ReactNativeBlobUtil.fs.stat(path);
      path = stat.path;
    }

    try {

      const res = await ReactNativeBlobUtil.fetch(
        "POST",
        "https://react-native-pz5p.onrender.com/api/work/start",
        {
          "Content-Type": "multipart/form-data",
        },
        [
          {
            name: "beforephoto",
            filename: image.fileName || `photo_${Date.now()}.jpg`,
            type: image.type || "image/jpeg",
            data: ReactNativeBlobUtil.wrap(path),
          }
        ]
      );

      console.log("✅ UPLOAD SUCCESS:", res.data);
      Alert.alert("Upload Done");

    } catch (e) {
      console.log("❌ UPLOAD ERROR:", e);
      Alert.alert("Upload Failed");
    }
  };
  return (
    <View className="bg-black" style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>

      <Button title="Pick From Gallery" onPress={pickImage} />
      <Button title="Capture From Camera" onPress={captureImage} />
      <Button title="Upload Image" onPress={uploadImage} />

      {image && (
        <Image
          source={{ uri: image.uri }}
          style={{ width: 120, height: 120, marginTop: 20 }}
        />
      )}

    </View>
  );
}



