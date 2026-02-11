import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

const CancelBookingModal = ({ visible, onClose, onConfirm }) => {
  const { width } = Dimensions.get("window");
  const isTablet = width >= 768;

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      statusBarTranslucent
    >
      {/* BACKDROP */}
      <View
        style={{
          flex: 1,
              backgroundColor: "rgba(0,0,0,0.80)", // 👈 YAHAN SE DIM EFFECT
          alignItems: "center",
          justifyContent: "center",
          paddingHorizontal: 24,
        }}
      >
        {/* CARD */}
        <View
          style={{
            width: isTablet ? 420 : "100%",
            backgroundColor: "#fff",
            borderRadius: 28,
            padding: 24,
          }}
        >
          {/* ICON */}
          <View className="items-center mb-4">
            <View
              style={{
                width: 56,
                height: 56,
                borderRadius: 28,
                backgroundColor: "#FEE2E2",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons name="warning" size={26} color="#EF4444" />
            </View>
          </View>

          {/* TITLE */}
          <Text className="text-xl font-heading text-center mb-2">
            Are you sure?
          </Text>

          {/* DESC */}
          <Text className="text-gray-500 text-center leading-5 mb-6">
            This action cannot be undone and a{" "}
            <Text className="font-semibold text-gray-700">
              cancellation fee
            </Text>{" "}
            may apply to this booking.
          </Text>

          {/* CONFIRM */}
          <TouchableOpacity
            onPress={onConfirm}
            activeOpacity={0.9}
            style={{
              backgroundColor: "#EF4444",
              paddingVertical: 16,
              borderRadius: 18,
              marginBottom: 12,
            }}
          >
            <Text className="text-white text-center font-heading text-base">
              Yes, Cancel
            </Text>
          </TouchableOpacity>

          {/* CANCEL */}
          <TouchableOpacity
            onPress={onClose}
            activeOpacity={0.8}
            style={{
              paddingVertical: 14,
              borderRadius: 18,
            }}
          >
            <Text className="text-center text-gray-500 font-heading">
              No, Keep Booking
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default CancelBookingModal;
