import React, { memo } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { navigate } from '../../../navigation/navigationService';

const ServiceCard = ({ item }) => {
   console.log(item.cardIcon ,"item.cardIcon")
  return (
      
    <View className="bg-white rounded-2xl w-[48%] shadow-sm overflow-hidden">
      {/* Image */}
      <Image
        source={{ uri: item.cardIcon }}
        className="w-full h-28 rounded-t-2xl"
        resizeMode="cover"
      />

      {/* Content */}
      <View className="p-3">
        <Text
          numberOfLines={2}
          className="text-[14px] font-semibold text-gray-900 mb-1"
        >
          {item.title}
        </Text>

        <Text className="text-[13px] text-gray-700 mb-3">
          ₹{item.price}
        </Text>
       
         
        <TouchableOpacity className="bg-blue-600 py-2 rounded-full" onPress={() => {
          navigate('book-now', {
            ServiceDetails: {
              _id: item._id,
              title: item.title,
              price: item.price,
              serviceType: item.serviceType,
              specialization: item.specialization,
              cardIcon : item.cardIcon,
              createdAt:item.createdAt

            }
          });
        }}>
          <Text className="text-white text-center font-semibold" >
            Book Now
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default memo(ServiceCard);
