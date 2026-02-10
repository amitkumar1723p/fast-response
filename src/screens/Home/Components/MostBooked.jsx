import React from 'react';
import { View, Text, Image, ActivityIndicator, TouchableOpacity } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';

import { useGetHomeServicesQuery } from '../../../redux/api/serviceApi';
import { ScrollView } from 'react-native-gesture-handler';
import { navigate } from '../../../navigation/navigationService';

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
      {/* Glow */}
      <View className="absolute inset-0 rounded-[12px] bg-blue-500 opacity-20 blur-xl" />

      {/* Card */}
      <View className="h-[280px] bg-white rounded-[12px] px-[20px] pt-6 pb-4 shadow-md shadow-blue-600">
        <Image
          source={{ uri: item?.cardIcon }}
          className="w-[118px] h-[118px] self-center mb-4"
        />

        {/* Title */}
        <Text
          numberOfLines={2}
          className="text-[13px] font-semibold text-[#40434D] leading-[22px]"
        >
          {item?.title}
        </Text>

        {/* Price */}
        <Text className="text-[13px] font-[700] text-[#4A63FF] mt-2">
          ₹{item?.price}
        </Text>

        {/* BOOK NOW BUTTON */}
        <TouchableOpacity
          onPress={() => {
            console.log(item, 'item')


            navigate('book-now', {
              ServiceDetails: {
                _id: item._id,
                title: item.title,
                price: item.price,
                serviceType: item.serviceType,
                specialization: item.specialization,
                cardIcon: item.cardIcon

              }


            });
            navigate('book-now', {
              ServiceDetails: {
                _id: item._id,
                title: item.title,
                price: item.price,
                serviceType: item.serviceType,
                specialization: item.specialization,
                cardIcon: item.cardIcon

              }
            });
          }}
          activeOpacity={0.8}
          className="mt-auto bg-blue-600 rounded-lg py-2"
        >
          <Text className="text-white text-center text-[13px] font-semibold">
            Book Now
          </Text>
        </TouchableOpacity>
      </View>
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
    <View className="mb-[20px] mt-[8px] mr-[16px] w-[148px]">
      <View className="h-[280px] bg-gray-200 rounded-[12px] px-[20px] pt-6 pb-4">
        <View className="w-[118px] h-[118px] bg-gray-300 rounded-lg self-center mb-4" />

        <View className="h-3 bg-gray-300 rounded w-full mb-2" />
        <View className="h-3 bg-gray-300 rounded w-2/3 mb-4" />

        <View className="h-4 bg-gray-300 rounded w-1/2 mt-auto mb-3" />

        <View className="h-[36px] bg-gray-300 rounded-lg" />
      </View>
    </View>
  );
};

/* ---------------------------------- */
/* Most Booked Section */
/* ---------------------------------- */
export default function MostBookedSection({ trendingScreen }) {
  const scrollX = useSharedValue(0);

  const {
    data: { services = [] } = {},
    isLoading,
    isError,
  } = useGetHomeServicesQuery({
    isMostBooked: true,
  });
  console.log(services, "data")

  return (
    <View className="mt-6">
      {!trendingScreen && (
        <Text className="text-[18px] font-semibold text-gray-900 mb-4 px-[24px]">
          Most Booked Services
        </Text>
      )}

      {/* 🔥 SKELETON */}
      {isLoading ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16 }}
        >
          {[1, 2, 3, 4].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </ScrollView>
      ) : isError ? <NotFound text="Something went wrong" /> : services.length === 0 ? <NotFound text="No services available right now" /> : (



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
              item={item}
              index={index}
              scrollX={scrollX}
            />
          )}
        />
      )}
    </View>
  );
}

