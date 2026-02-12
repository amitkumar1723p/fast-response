    // import React from "react";
    // import {
    // Modal,
    // View,
    // Text,
    // TouchableOpacity,
    // Dimensions,
    // Pressable,
    // BackHandler,
    // } from "react-native";
    // import Ionicons from "react-native-vector-icons/Ionicons";

    // const CancelBookingModal = ({ visible, onClose, onConfirm }) => {
    // const { width } = Dimensions.get("window");
    // const isTablet = width >= 768;

    // // 🔥 ANDROID BACK BUTTON HANDLE
    // React.useEffect(() => {
    //     if (!visible) return;

    //     const backHandler = BackHandler.addEventListener(
    //     "hardwareBackPress",
    //     () => {
    //         onClose(); // 👈 pehle modal close
    //         return true; // 👈 screen back hone se roke
    //     }
    //     );

    //     return () => backHandler.remove();
    // }, [visible]);

    // return (
    //     <Modal
    //     transparent
    //     visible={visible}
    //     animationType="fade"
    //     statusBarTranslucent
    //     onRequestClose={onClose} // 👈 Android safety
    //     >
    //     {/* BACKDROP */}
    //     <Pressable
    //         onPress={onClose} // 👈 BACKGROUND TAP = CLOSE
    //         style={{
    //         flex: 1,
    //         backgroundColor: "rgba(0,0,0,0.80)",
    //         alignItems: "center",
    //         justifyContent: "center",
    //         paddingHorizontal: 24,
    //         }}
    //     >
    //         {/* STOP PROPAGATION (CARD PRESS PE CLOSE NA HO) */}
    //         <Pressable
    //         onPress={() => {}}
    //         style={{
    //             width: isTablet ? 420 : "100%",
    //             backgroundColor: "#fff",
    //             borderRadius: 28,
    //             padding: 24,
    //         }}
    //         >
    //         {/* ICON */}
    //         <View className="items-center mb-4">
    //             <View
    //             style={{
    //                 width: 56,
    //                 height: 56,
    //                 borderRadius: 28,
    //                 backgroundColor: "#FEE2E2",
    //                 alignItems: "center",
    //                 justifyContent: "center graphicalQ",
    //                 justifyContent: "center",
    //             }}
    //             >
    //             <Ionicons name="warning" size={26} color="#EF4444" />
    //             </View>
    //         </View>

    //         {/* TITLE */}
    //         <Text className="text-xl font-heading text-center mb-2">
    //             Are you sure?
    //         </Text>

    //         {/* DESC */}
    //         <Text className="text-gray-500 text-center leading-5 mb-6">
    //             This action cannot be undone and a{" "}
    //             <Text className="font-semibold text-gray-700">
    //             cancellation fee
    //             </Text>{" "}
    //             may apply to this booking.
    //         </Text>

    //         {/* CONFIRM */}
    //         <TouchableOpacity
    //             onPress={onConfirm}
    //             activeOpacity={0.9}
    //             style={{
    //             backgroundColor: "#EF4444",
    //             paddingVertical: 16,
    //             borderRadius: 18,
    //             marginBottom: 12,
    //             }}
    //         >
    //             <Text className="text-white text-center font-heading text-base">
    //             Yes, Cancel
    //             </Text>
    //         </TouchableOpacity>

    //         {/* CANCEL */}
    //         <TouchableOpacity
    //             onPress={onClose}
    //             activeOpacity={0.8}
    //             style={{
    //             paddingVertical: 14,
    //             borderRadius: 18,
    //             }}
    //         >
    //             <Text className="text-center text-gray-500 font-heading">
    //             No, Keep Booking
    //             </Text>
    //         </TouchableOpacity>
    //         </Pressable>
    //     </Pressable>
    //     </Modal>
    // );
    // };

    // export default CancelBookingModal;
import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  Pressable,
  BackHandler,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

const CancelBookingModal = ({
  visible,
  onClose,
  onCancelBookingConfirm,
  onReschedule,
}) => {
  const { width } = Dimensions.get("window");
  const isTablet = width >= 768;

  // 🔥 ANDROID BACK BUTTON
  React.useEffect(() => {
    if (!visible) return;

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        onClose();
        return true;
      }
    );

    return () => backHandler.remove();
  }, [visible]);

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      {/* BACKDROP */}
      <Pressable
        onPress={onClose}
        style={{
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.6)",
          alignItems: "center",
          justifyContent: "center",
          paddingHorizontal: 24,
        }}
      >
        {/* CARD */}
        <Pressable
          onPress={() => {}}
          style={{
            width: isTablet ? 420 : "100%",
            backgroundColor: "#fff",
            borderRadius: 28,
            padding: 24,
          }}
        >
          {/* ICON */}
          <View className="items-center mb-4 ">
            <View
              style={{
                width: 56,
                height: 56,
                borderRadius: 28,
                backgroundColor: "#FEF3C7",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons name="calendar-outline" size={26} color="#F59E0B" />
            </View>
          </View>

          {/* TITLE */}
          <Text className="text-xl font-heading text-center mb-2 ">
             Cancel or reschedule your booking?
          </Text>

          {/* DESC */}
        <Text className="text-gray-500 text-center leading-5 mb-6">
  Reschedule if you want a different time.
  Cancel only if you no longer need this service.
</Text>

          {/* 🔁 RESCHEDULE */}
          <TouchableOpacity
            onPress={onReschedule}
            activeOpacity={0.9}
            style={{
              backgroundColor: "#2563EB",
              paddingVertical: 16,
              borderRadius: 18,
              marginBottom: 12,
            }}
          >
            <Text className="text-white text-center font-heading text-base">
              Reschedule Booking
            </Text>
          </TouchableOpacity>

          {/* ❌ CANCEL */}
          <TouchableOpacity
            onPress={onCancelBookingConfirm}
            activeOpacity={0.9}
            style={{
              backgroundColor: "#FEE2E2",
              paddingVertical: 14,
              borderRadius: 18,
              marginBottom: 6,
            }}
          >
            <Text className="text-center font-heading text-base text-red-600">
              Cancel Booking
            </Text>
          </TouchableOpacity>

          {/* KEEP */}
          {/* <TouchableOpacity
            onPress={onClose}
            activeOpacity={0.8}
            style={{ paddingVertical: 12 }}
          >
            <Text className="text-center text-gray-500 font-heading">
              Keep Booking
            </Text>
          </TouchableOpacity> */}
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default CancelBookingModal;
