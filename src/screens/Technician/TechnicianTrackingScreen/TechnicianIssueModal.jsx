
import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Pressable,
  Animated,
  PanResponder,
  BackHandler,
  TextInput
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

const ISSUES = [
  { title: "Need Specialist", icon: "person-add-outline" },
  { title: "Require Spare Parts", icon: "construct-outline" },
  { title: "Customer Not Available", icon: "person-off-outline" },
  { title: "Location Issue", icon: "navigate-outline" }
];

const TechnicianIssueModal = ({ visible, onClose }) => {

  const [step, setStep] = useState("LIST");
  const [selectedIssue,setSelectedIssue]=useState("");

  const translateY = useRef(new Animated.Value(300)).current;

  useEffect(() => {
    if (visible) {
      setStep("LIST");
      Animated.timing(translateY, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true
      }).start();
    }
  }, [visible]);

  useEffect(() => {
    const backAction = () => {
      if (visible) {
        if (step === "FORM") {
          setStep("LIST");
        } else {
          closeModal();
        }
        return true;
      }
      return false;
    };
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );
    return () => backHandler.remove();
  }, [visible, step]);

  const closeModal = () => {
    Animated.timing(translateY, {
      toValue: 300,
      duration: 200,
      useNativeDriver: true
    }).start(() => onClose());
  };

  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => g.dy > 5,
    onPanResponderMove: (_, g) => {
      if (g.dy > 0) translateY.setValue(g.dy);
    },
    onPanResponderRelease: (_, g) => {
      if (g.dy > 120) closeModal();
      else Animated.spring(translateY,{toValue:0,useNativeDriver:true}).start();
    }
  });

  return (
    <Modal visible={visible} transparent animationType="fade">

      <Pressable onPress={closeModal} className="flex-1 bg-black/30 justify-end">

        <Animated.View
          {...panResponder.panHandlers}
          style={{ transform:[{translateY}] }}
          className="bg-white rounded-t-[30px] px-5 pt-5 pb-8"
        >

          {/* HANDLE */}
          <View className="items-center mb-4">
            <View className="w-14 h-[5px] bg-gray-300 rounded-full"/>
          </View>

          {/* STEP 1 LIST */}
          {step === "LIST" && (
            <>
              <Text className="text-lg font-heading mb-5">
                Select Issue Type
              </Text>

              {ISSUES.map((item,index)=>(
                <TouchableOpacity
                  key={index}
                  onPress={()=>{
                    setSelectedIssue(item.title);
                    setStep("FORM");
                  }}
                  className="flex-row items-center py-4 border-b border-dashed border-gray-300"
                >
                  <Ionicons
                    name={item.icon}
                    size={18}
                    color="#374151"
                  />
                  <Text className="text-base text-gray-700 ml-3">
                    {item.title}
                  </Text>
                </TouchableOpacity>
              ))}
            </>
          )}

          {/* STEP 2 FORM */}
          {step === "FORM" && (
            <>
              <TouchableOpacity onPress={()=>setStep("LIST")}>
                <Ionicons name="close" size={22}/>
              </TouchableOpacity>

              <Text className="text-lg font-heading my-4">
                {selectedIssue}
              </Text>

              {/* NEED SPECIALIST */}
              {selectedIssue==="Need Specialist" && (
                <>
                  <TextInput
                    placeholder="Specialization"
                    className="border border-gray-300 rounded-xl px-4 py-3 mb-3"
                  />
                  <TextInput
                    placeholder="Reason"
                    multiline
                    numberOfLines={4}
                    style={{height:100,textAlignVertical:"top"}}
                    className="border border-gray-300 rounded-xl px-4 py-3"
                  />
                </>
              )}

              {/* REQUIRE PARTS */}
              {selectedIssue==="Require Spare Parts" && (
                <>
                  <TextInput
                    placeholder="Product Name"
                    className="border border-gray-300 rounded-xl px-4 py-3 mb-3"
                  />
                  <TextInput
                    placeholder="Enter Quantity"
                    className="border border-gray-300 rounded-xl px-4 py-3 mb-3"
                  />
                  <TextInput
                    placeholder="Details"
                    multiline
                    numberOfLines={4}
                    style={{height:100,textAlignVertical:"top"}}
                    className="border border-gray-300 rounded-xl px-4 py-3"
                  />
                </>
              )}

              {/* CUSTOMER NOT AVAILABLE / LOCATION */}
              {(selectedIssue==="Customer Not Available" || selectedIssue==="Location Issue") && (
                <TextInput
                  placeholder="Describe"
                  multiline
                  numberOfLines={5}
                  style={{height:120,textAlignVertical:"top"}}
                  className="border border-gray-300 rounded-xl px-4 py-3"
                />
              )}

              <TouchableOpacity className="mt-5 py-3 bg-blue-600 rounded-xl items-center">
                <Text className="text-white font-heading">
                  Submit
                </Text>
              </TouchableOpacity>
            </>
          )}

        </Animated.View>

      </Pressable>

    </Modal>
  );
};

export default TechnicianIssueModal;
