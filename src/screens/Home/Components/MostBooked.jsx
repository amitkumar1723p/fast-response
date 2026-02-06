import React from 'react';
import { View, Text, Image, ActivityIndicator } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';

import { useGetHomeServicesQuery } from '../../../redux/api/serviceApi';

const CARD_WIDTH = 148;
const CARD_HEIGHT = 280;

/* ---------------------------------- */
/* Card Component (UNCHANGED UI) */
/* ---------------------------------- */
const Card = ({ item, index, scrollX }) => {
  const animatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      scrollX.value,
      [(index - 1) * CARD_WIDTH, index * CARD_WIDTH, (index + 1) * CARD_WIDTH],
      [0.94, 1, 0.94],
      Extrapolate.CLAMP,
    );

    return {
      transform: [{ scale }],
    };
  });

  return (
    <Animated.View
      style={[animatedStyle, { width: CARD_WIDTH }]}
      className="mb-[20px] mt-[8px] mr-[16px]"
    >
      {/* Blue Glow */}
      <View className="absolute inset-0 rounded-[12px] bg-blue-500 opacity-20 blur-xl" />

      {/* Card */}
      <View className="h-[280px] bg-white rounded-[12px] px-[34px] pt-6 pb-4 shadow-md shadow-blue-600">
       {console.log(item.image ,"item.image")}
        <Image
          source={{ uri: item.image }}
          className="w-[118px] h-[118px] object-cover self-center mb-4"
        />

        {/* Title */}
        <Text
          numberOfLines={2}
          className="text-[13px] font-semibold text-[#40434D] leading-[22px]"
        >
          {item.title }
        </Text>

        {/* Price */}
        <Text className="text-[13px] font-[700] text-[#4A63FF] mt-2">
          ₹{item.price}
        </Text>

        {/* Rating */}
        <View className="flex-row items-center mt-auto">
          <Text className="text-[14px] text-orange-400">★★★★☆</Text>

          <Text className="text-[13px] text-gray-400 ml-auto">
            ({item.totalBookings || 0})
          </Text>
        </View>
      </View>
    </Animated.View>
  );
};

/* ---------------------------------- */
/* Most Booked Section */
/* ---------------------------------- */
export default function MostBookedSection({trendingScreen}) {
  const scrollX = useSharedValue(0);

  const {
  data: { services = [] } = {},
    isLoading,
    isError,
  } = useGetHomeServicesQuery({
    isMostBooked: true,
  });

    
  if (isLoading) {
    return (
      <View className="h-[300px] justify-center items-center">
        <ActivityIndicator size="large" color="#4A63FF" />
      </View>
    );
  }

  if (isError || services.length === 0) {
    return null;
  }

  return (
    <View className="mt-6">
       {
        !trendingScreen &&   <Text className="text-[18px] font-semibold text-gray-900 mb-4 px-[24px]">
       
          "Most Booked Services"
       
       
      </Text>
       }
    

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
            item={{
              title: item.title,
              image: item.cardIcon,
              price: item.price,
              totalBookings: item.totalBookings,
            }}
            index={index}
            scrollX={scrollX}
          />
        )}
      />
    </View>
  );
}
