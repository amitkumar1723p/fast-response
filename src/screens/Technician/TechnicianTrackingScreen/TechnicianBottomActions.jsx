import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import  TechnicianIssueModal from './TechnicianIssueModal'
const TechnicianBottomActions = () => {
const [issueVisible, setIssueVisible] = useState(false);
  return (

     <> 
    <View className="bg-white rounded-t-[30px] px-5 pt-4 pb-8 shadow-xl">

      <View className="items-center mb-4">
        <View className="w-14 h-[5px] bg-gray-200 rounded-full"/>
      </View>

      <TouchableOpacity
        className="bg-blue-600 py-4 rounded-xl flex-row justify-center items-center mb-3"
      >
        <Ionicons name="navigate" size={18} color="#fff"/>
        <Text className="text-white ml-2 font-heading">
          Start Tracking
        </Text>
      </TouchableOpacity>

   <TouchableOpacity
  onPress={() => setIssueVisible(true)}
  className="bg-orange-500 py-4 rounded-xl flex-row justify-center items-center"
>
  <Ionicons name="alert-circle-outline" size={18} color="#fff"/>
  <Text className="text-white ml-2 font-heading">
    Got Issue ?
  </Text>
</TouchableOpacity>

    </View>

<TechnicianIssueModal
  visible={issueVisible}
  onClose={() => setIssueVisible(false)}
  onSelect={(issue) => {
    console.log(issue);
    setIssueVisible(false);
  }}
/>
    </>
  );
};

export default TechnicianBottomActions;
