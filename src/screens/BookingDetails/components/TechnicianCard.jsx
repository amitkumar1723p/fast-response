// components/TechnicianCard.js
import { useRoute } from '@react-navigation/native';
import React from 'react';
import { View, Text, TouchableOpacity, Image, Alert, Linking } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
const TechnicianCard = () => {

  const route = useRoute()
  const { workId, technicianId, bookingData } = route?.params;
  const technician = bookingData?.assignedTechnician
    

  
  const callTechnician = (phone) => {
    if (!phone) {
      Alert.alert("Unavailable", "Technician phone number not available");
      return;
    }

    Linking.openURL(`tel:${phone}`).catch(() =>
      Alert.alert("Error", "Unable to make a call")
    );
  };

 


const messageTechnician = async (phone) => {
  if (!phone) {
    Alert.alert("Unavailable", "Technician phone number not available");
    return;
  }

  const whatsappUrl = `whatsapp://send?phone=91${phone}`;
  const whatsappWebUrl = `https://wa.me/91${phone}`;

  try {
    const canOpen = await Linking.canOpenURL(whatsappUrl);

    if (canOpen) {
      // ✅ WhatsApp installed
      await Linking.openURL(whatsappUrl);
    } else {
      // ❌ WhatsApp not installed → open browser
      await Linking.openURL(whatsappWebUrl);
    }
  } catch (error) {
    Alert.alert("Error", "Unable to open WhatsApp");
  }
};







  return (
    <View className="bg-white rounded-2xl p-4 border border-gray-200 flex-row items-center justify-between">
      <View>
        <Text className="font-heading text-base">
          Lead Technician
        </Text>
        <Text className="text-gray-500 text-sm">
          Security Specialist
        </Text>

        <View className="flex-row gap-3 mt-3">
          {/* <TouchableOpacity className="bg-blue-600 px-4 py-2 rounded-xl flex-row items-center gap-2">
            <Ionicons name="call" size={14} color="#fff" />
            <Text className="text-white text-sm font-heading">
              Call
            </Text>
          </TouchableOpacity> */}

          <TouchableOpacity
            disabled={!technician?.phone}
            onPress={() => callTechnician(technician?.phone)}
            className={`px-4 py-2 rounded-xl flex-row items-center gap-2 ${technician?.phone ? "bg-blue-600" : "bg-gray-300"
              }`}
          >
            <Ionicons name="call" size={14} color="#fff" />
            <Text className="text-white text-sm font-heading">
              Call
            </Text>
          </TouchableOpacity>

       <TouchableOpacity
  disabled={!technician?.phone}
  onPress={() => messageTechnician('9718451723')}
  className={`px-4 py-2 rounded-xl flex-row items-center gap-2 ${
    technician?.phone ? "bg-gray-100" : "bg-gray-200"
  }`}
>
  <Ionicons name="chatbubble-outline" size={14} />
  <Text className="text-sm font-heading">
    Message
  </Text>
</TouchableOpacity>
        </View>
      </View>

      {/* <Image
        source={{ uri: 'https://i.pravatar.cc/100' }}
        className="h-16 w-16 rounded-[10px] border border-rose-200"
      /> */}

      <View className="h-16 w-16 rounded-[10px] border border-rose-200 items-center justify-center bg-rose-50">
  <MaterialIcons name="engineering" size={32} color="#e11d48" />
</View>
    </View>
  );
};

export default TechnicianCard;
