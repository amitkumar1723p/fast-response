import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Pressable,
  Animated,
  PanResponder,
  BackHandler
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

const ISSUES = [
  { title: "Need Specialist", icon: "person-add-outline" },
  { title: "Require Spare Parts", icon: "construct-outline" },
  { title: "Customer Not Available", icon: "person-off-outline" },
  { title: "Location Issue", icon: "navigate-outline" }
];

const TechnicianIssueModal = ({
  visible,
  onClose,
  onSelect
}) => {

  const translateY = useRef(new Animated.Value(300)).current;

  // 🔥 SLIDE UP WHEN OPEN
  useEffect(() => {
    if (visible) {
      Animated.timing(translateY, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true
      }).start();
    }
  }, [visible]);

  // 🔥 BACK BUTTON CLOSE
  useEffect(() => {
    const backAction = () => {
      if (visible) {
        closeModal();
        return true;
      }
      return false;
    };
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );
    return () => backHandler.remove();
  }, [visible]);

  const closeModal = () => {
    Animated.timing(translateY, {
      toValue: 300,
      duration: 200,
      useNativeDriver: true
    }).start(() => onClose());
  };

  // 🔥 SWIPE DOWN CLOSE
  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: (_, gesture) =>
      gesture.dy > 5,
    onPanResponderMove: (_, gesture) => {
      if (gesture.dy > 0) {
        translateY.setValue(gesture.dy);
      }
    },
    onPanResponderRelease: (_, gesture) => {
      if (gesture.dy > 120) {
        closeModal();
      } else {
        Animated.spring(translateY, {
          toValue: 0,
          useNativeDriver: true
        }).start();
      }
    }
  });

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={closeModal}
    >

      {/* BACKDROP */}
      <Pressable
        onPress={closeModal}
        className="flex-1 bg-black/30 justify-end"
      >

        {/* CARD */}
        <Animated.View
          {...panResponder.panHandlers}
          style={{
            transform: [{ translateY }]
          }}
          className="bg-white rounded-t-[30px] px-5 pt-5 pb-8"
        >

          {/* HANDLE */}
          <View className="items-center mb-4">
            <View className="w-14 h-[5px] bg-gray-300 rounded-full"/>
          </View>

          <Text className="text-gray-800 text-lg font-heading mb-5">
            Select Issue Type
          </Text>

          {ISSUES.map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => {
                onSelect(item.title);
                closeModal();
              }}
              className="flex-row items-center py-4 border-b border-dashed border-gray-300"
            >
              <Ionicons
                name={item.icon}
                size={20}
                color="#2563EB"
              />
              <Text className="text-gray-700 ml-3 text-base font-body">
                {item.title}
              </Text>
            </TouchableOpacity>
          ))}

          {/* CANCEL */}
          <TouchableOpacity
            onPress={closeModal}
            className="mt-5 py-3 bg-red-500 rounded-xl items-center"
          >
            <Text className="text-white font-heading">
              Cancel
            </Text>
          </TouchableOpacity>

        </Animated.View>

      </Pressable>

    </Modal>
  );
};

export default TechnicianIssueModal;
