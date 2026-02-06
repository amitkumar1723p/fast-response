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
const Card = ({ item, index, scrollX }) => {
   console.log(item ,"item")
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
      className="w-[134px] bg-[#fff] rounded-xl mr-3 p-2 shadow-md py-[2px]"
    >
      <Image
        source={{ uri: item.image }}
        className="w-[120px] h-[80px] rounded-[8px] my-[8px]"
        resizeMode="cover"
      />

      <Text className="text-[14px] font-[500] text-[#000000]">
        {item.title}
      </Text>

      <Text className="text-[12px] text-[#0000008A] mt-1">
        ⭐ {item.rating}
      </Text>

      <Text className="text-[14px] font-[600] text-[#4A63FF] mt-1 mb-[8px]">
        {item.price}
      </Text>
    </Animated.View>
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

  if (isLoading) {
    return (
      <View className="h-[160px] justify-center items-center">
        <ActivityIndicator size="small" color="#4A63FF" />
      </View>
    );
  }

  if (isError || services.length === 0) {
    return null;
  }

  return (
    <View className="mt-4 bg-[#EDEEF1] py-[24px] overflow-hidden">
      <Text className="text-[16px] font-[700] text-gray-900 mb-[8px] px-4">
        New Launched Services
      </Text>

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
              rating: item.rating > 0 ? item.rating : 'New',
              price: `₹${item.price}`,
            }}
            index={index}
            scrollX={scrollX}
          />
        )}
      />
    </View>
  );
}
