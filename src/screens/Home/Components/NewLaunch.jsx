import React from 'react';
import { View, Text, Image, ActivityIndicator } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';

import { useGetHomeServicesQuery } from '../../../redux/api/serviceApi';

const CARD_WIDTH = 160;

/* ---------------- Card (NO UI CHANGE) ---------------- */
import { TouchableOpacity } from 'react-native';
import { navigate } from '../../../navigation/navigationService';

const Card = ({ item, index, scrollX }) => {
  const rStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      scrollX.value,
      [(index - 1) * CARD_WIDTH, index * CARD_WIDTH, (index + 1) * CARD_WIDTH],
      [0.95, 1, 0.95],
      Extrapolate.CLAMP,
    );
    return { transform: [{ scale }] };
  });

  return (
    <Animated.View
      style={rStyle}
      className="w-[134px] h-[220px] bg-white rounded-xl mr-3 p-2 shadow-md"
    >
      {/* CONTENT */}
      <View className="flex-1">
        {/* IMAGE */}
        <Image
          source={{ uri: item?.cardIcon }}
          className="w-[120px] h-[80px] rounded-[8px] mt-[6px] mb-[6px] self-center"
          resizeMode="cover"
        />

        {/* TITLE */}
        <Text
          numberOfLines={2}
          className="text-[14px] font-[500] text-black leading-[18px]"
        >
          {item?.title}
        </Text>

        {/* PRICE */}
        <Text className="text-[14px] font-[600] text-[#4A63FF] mt-[4px]">
          ₹ {item.price}
        </Text>
      </View>

      {/* 🔵 BOOK NOW – FIXED AT BOTTOM */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() =>{
           console.log({
            _id: item._id,
              title: item.title,
              price: item.price,
              serviceType: item.serviceType,
              specialization: item.specialization,
              cardIcon: item.cardIcon,
           })
            navigate('book-now', {
            ServiceDetails: {
              _id: item._id,
              title: item.title,
              price: item.price,
              serviceType: item.serviceType,
              specialization: item.specialization,
              cardIcon: item.cardIcon,
            },
          })
        }

        
        }
        className="bg-blue-600 rounded-lg py-[6px] mt-auto"
      >
        <Text className="text-white text-center text-[12px] font-[600]">
          Book Now
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};


const NotFound = ({ text = 'No services found' }) => {
  return (
    <View className="h-[180px] justify-center items-center">
      <Text className="text-gray-500 text-[14px]">
        {text}
      </Text>
    </View>
  );
};


const SkeletonCard = () => {
  return (
    <View className="w-[134px] mr-3">
      <View className="bg-gray-200 rounded-xl p-2 py-[2px]">
        <View className="w-[120px] h-[80px] bg-gray-300 rounded-[8px] my-[8px]" />

        <View className="h-4 bg-gray-300 rounded w-3/4 mb-2" />
        <View className="h-3 bg-gray-300 rounded w-1/2 mb-2" />
        <View className="h-4 bg-gray-300 rounded w-1/3" />
      </View>
    </View>
  );
};




/* ---------------- Section ---------------- */
export default function NewLaunch() {
  const scrollX = useSharedValue(0);

  const {
    data: { services = [] } = {},
    isLoading,
    isError,
  } = useGetHomeServicesQuery({
    isNewLaunched: true,
  });

  return (
    <View className="mt-4 bg-[#EDEEF1] py-[24px] overflow-hidden">
      <Text className="text-[16px] font-[700] text-gray-900 mb-[8px] px-4">
        New Launched Services
      </Text>

      {/* 🔥 SKELETON */}
      {isLoading ? (
        <Animated.FlatList
          data={[1, 2, 3, 4]}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(i) => i.toString()}
          contentContainerStyle={{ paddingHorizontal: 16 }}
          renderItem={() => <SkeletonCard />}
        />
      ) : isError   ?   <NotFound text="Something went wrong" />: services.length === 0 ?   <NotFound text="No services available right now" /> : (
        <Animated.FlatList
          data={services}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item._id}
          contentContainerStyle={{ paddingHorizontal: 16 }}
          scrollEventThrottle={16}
          onScroll={(e) => {
            scrollX.value = e.nativeEvent.contentOffset.x;
          }}
          renderItem={({ item, index }) => (
            <Card
              item={ item}
              index={index}
              scrollX={scrollX}
            />
          )}
        />
      )}
    </View>
  );
}

