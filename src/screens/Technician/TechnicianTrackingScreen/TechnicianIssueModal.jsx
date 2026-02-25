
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
  TextInput,
  Alert
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useGotIssueMutation } from "../../../redux/api/technicaianApi";
import useHandleMutation from "../../../hooks/useHandleMutation";
const ISSUES = [
  { title: "Need Specialist", icon: "person-add-outline" },
  { title: "Require Spare Parts", icon: "construct-outline" },
  { title: "Customer Not Available", icon: "person-off-outline" },
  // { title: "Location Issue", icon: "navigate-outline" }
];

const TechnicianIssueModal = ({ visible, onClose, workId, currentStatus }) => {

  const [step, setStep] = useState("LIST");
  const [selectedIssue, setSelectedIssue] = useState("");
  const [gotIssue] = useGotIssueMutation();
  const { handleMutation, Loading } = useHandleMutation();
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
  const [issueForm, setIssueForm] = useState({





  });
  const closeModal = () => {
    Animated.timing(translateY, {
      toValue: 300,
      duration: 200,
      useNativeDriver: true
    }).start(() => onClose());

    setIssueForm({})
  };



  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => g.dy > 5,
    onPanResponderMove: (_, g) => {
      if (g.dy > 0) translateY.setValue(g.dy);
    },
    onPanResponderRelease: (_, g) => {
      if (g.dy > 120) closeModal();
      else Animated.spring(translateY, { toValue: 0, useNativeDriver: true }).start();
    }
  });

  const STOP_TRACKING_REASONS = [
    { title: "Personal Emergency", type: "personal_emergency", icon: "medkit-outline" },
    { title: "Vehicle Breakdown", type: "vehicle_breakdown", icon: "car-outline" },
    { title: "Health Issue", type: "health_issue", icon: "fitness-outline" },
    { title: "Safety Concern", type: "safety_concern", icon: "shield-outline" },
    { title: "Customer Requested Delay", type: "customer_delay", icon: "time-outline" },
    { title: "Other", type: "other", icon: "alert-circle-outline" }
  ];
  const isDispatch = currentStatus === "dispatch";
  const handleSubmitIssue = async () => {

  if (Loading) return;

  let payload = {
    workId: workId,
    issueType: "",
    remarks: ""
  };

  // 🔴 DISPATCH CASE (STOP TRACKING)
  if (isDispatch) {

    payload.issueType = "stop_tracking";         // common issue type
    payload.reason = selectedIssue?.type;        // personal_emergency etc
    payload.remarks = issueForm.describe || "";  // optional desc

  } else {

    // 🟢 NORMAL ISSUE FLOW
    switch (selectedIssue) {

      case "Need Specialist":
        payload.issueType = "need_specialist";
        payload.specializationRequired = issueForm.specialization;
        payload.reason = issueForm.reason;
        break;

      case "Require Spare Parts":
        payload.issueType = "need_parts";
        payload.remarks = `${issueForm.productName} | Qty: ${issueForm.quantity} | ${issueForm.details}`;
        break;

      case "Customer Not Available":
        payload.issueType = "customer_unavailable";
        payload.remarks = issueForm.describe;
        break;

      case "Location Issue":
        payload.issueType = "location_issue";
        payload.remarks = issueForm.describe;
        break;
    }

  }

  try {

    await handleMutation({
      apiFunc: gotIssue,
      params: payload
    });

    onClose();  // success pe modal close

  } catch (err) {

    console.log("Issue Raise Failed", err);

  }

};


  const handleChange = (key, value) => {
    setIssueForm(prev => ({
      ...prev,
      [key]: value
    }));
  };

  

  return (
    <Modal visible={visible} transparent animationType="fade">

      <Pressable onPress={closeModal} className="flex-1 bg-black/30 justify-end">

        <Animated.View
          {...panResponder.panHandlers}
          style={{ transform: [{ translateY }] }}
          className="bg-white rounded-t-[30px] px-5 pt-5 pb-8"
        >

          {/* HANDLE */}
          <View className="items-center mb-4">
            <View className="w-14 h-[5px] bg-gray-300 rounded-full" />
          </View>


          {/* STEP 1 LIST */}
          {step === "LIST" && (
            <>
              <Text className="text-lg font-heading mb-5">
                {isDispatch ? "Why do you want to stop tracking?" : "Select Issue Type"}
              </Text>

              {(isDispatch ? STOP_TRACKING_REASONS : ISSUES).map((item, index) => (
                <TouchableOpacity
                  key={index}
                  // onPress={() => {
                  //   setSelectedIssue(item.title);
                  //   setStep("FORM");
                  // }}
                  onPress={() => {

                    if (isDispatch) {
                      setSelectedIssue(item);
                    } else {
                      setSelectedIssue(item.title);
                    }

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
              <TouchableOpacity onPress={() => setStep("LIST")}>
                <Ionicons name="close" size={22} />
              </TouchableOpacity>

              <Text className="text-lg font-heading my-4">
                {isDispatch ? selectedIssue?.title : selectedIssue}
              </Text>

              {/* NEED SPECIALIST */}
              {selectedIssue === "Need Specialist" && (
                <>
                  <TextInput
                    value={issueForm?.specialization}
                    onChangeText={(val) => handleChange("specialization", val)}
                    placeholder="Specialization"
                    className="border border-gray-300 rounded-xl px-4 py-3 mb-3"
                  />

                  <TextInput
                    value={issueForm?.reason}
                    onChangeText={(val) => handleChange("reason", val)}
                    placeholder="Reason"
                    multiline
                    numberOfLines={4}
                    style={{ height: 100, textAlignVertical: "top" }}
                    className="border border-gray-300 rounded-xl px-4 py-3"
                  />
                </>
              )}

              {/* REQUIRE PARTS */}
              {selectedIssue === "Require Spare Parts" && (
                <>
                  <TextInput
                    value={issueForm?.productName}
                    onChangeText={(val) => handleChange("productName", val)}
                    placeholder="Product Name"
                    className="border border-gray-300 rounded-xl px-4 py-3 mb-3"
                  />

                  <TextInput
                    value={issueForm?.quantity}
                    onChangeText={(val) => handleChange("quantity", val)}
                    keyboardType="numeric"
                    placeholder="Enter Quantity"
                    className="border border-gray-300 rounded-xl px-4 py-3 mb-3"
                  />

                  <TextInput
                    value={issueForm?.details}
                    onChangeText={(val) => handleChange("details", val)}
                    placeholder="Details"
                    multiline
                    numberOfLines={4}
                    style={{ height: 100, textAlignVertical: "top" }}
                    className="border border-gray-300 rounded-xl px-4 py-3"
                  />
                </>
              )}

              {/* CUSTOMER NOT AVAILABLE / LOCATION */}
              {
                (
                  isDispatch ||
                  (selectedIssue === "Customer Not Available" || selectedIssue === "Location Issue")
                ) && (
                  <TextInput
                    value={issueForm?.describe}
                    onChangeText={(val) => handleChange("describe", val)}
                    placeholder={isDispatch ? "Add description (optional)" : "Describe"}
                    multiline
                    numberOfLines={5}
                    style={{ height: 120, textAlignVertical: "top" }}
                    className="border border-gray-300 rounded-xl px-4 py-3"
                  />
                )
              }

              <TouchableOpacity
                disabled={Loading}
                onPress={handleSubmitIssue}
                className={`mt-5 py-3 rounded-xl items-center ${Loading ? 'bg-gray-400' : 'bg-blue-600'}`}
              >
                <Text className="text-white font-heading">
                  {Loading ? "Submitting..." : "Submit"}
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
