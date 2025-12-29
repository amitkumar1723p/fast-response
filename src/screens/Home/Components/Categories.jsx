import React from 'react';
import { View, Text, Image } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';

const CARD_WIDTH = 148;
const CARD_HEIGHT = 280;

const DATA = [
  {
    id: '1',
    title: 'Xiaomi Running Shoes for Men',
    category:'Construction',
    image: 'https://images.pexels.com/photos/4792509/pexels-photo-4792509.jpeg',
    price: 'USD 60.00',
    reviews: 38,
  },
  {
    id: '2',
    title: 'Xiaomi Running Shoes for Men',
    category:'Construction',
    image: 'https://images.pexels.com/photos/4792509/pexels-photo-4792509.jpeg',
    price: 'USD 60.00',
    reviews: 38,
  },
  {
    id: '3',
    title: 'Xiaomi Running Shoes for Men',
    category:'Electrical',
    image: 'https://images.pexels.com/photos/4792509/pexels-photo-4792509.jpeg',
    price: 'USD 60.00',
    reviews: 38,
  },
   {
    id: '4',
    title: 'Xiaomi Running Shoes for Men',
    category:'Electrical',
    image: 'https://images.pexels.com/photos/4792509/pexels-photo-4792509.jpeg',
    price: 'USD 60.00',
    reviews: 38,
  },
   {
    id: '5',
    title: 'Xiaomi Running Shoes for Men',
    category:'Electrical',
    image: 'https://images.pexels.com/photos/4792509/pexels-photo-4792509.jpeg',
    price: 'USD 60.00',
    reviews: 38,
  },
   {
    id: '6',
    title: 'Xiaomi Running Shoes for Men',
    category:'Electrical',
    image: 'https://images.pexels.com/photos/4792509/pexels-photo-4792509.jpeg',
    price: 'USD 60.00',
    reviews: 38,
  },
   {
    id: '7',
    title: 'Xiaomi Running Shoes for Men',
    category:'Construction',
    image: 'https://images.pexels.com/photos/4792509/pexels-photo-4792509.jpeg',
    price: 'USD 60.00',
    reviews: 38,
  },
   {
    id: '8',
    title: 'Xiaomi Running Shoes for Men',
    category:'Construction',
    image: 'https://images.pexels.com/photos/4792509/pexels-photo-4792509.jpeg',
    price: 'USD 60.00',
    reviews: 38,
  },
];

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
    <View>
      <Animated.View
        style={[animatedStyle, { width: CARD_WIDTH }]}
        className=" mb-[20px] mt-[8px] mr-[16px]"
      >
        <View className="absolute  rounded-[12px]  bg-blue-500 opacity-20 blur-xl" />

        <View className="h-[280px] bg-white rounded-[12px] px-4 pt-6 pb-4 shadow-md shadow-blue-600">

          <Image
            source={{ uri: item.image }}
            
            className="w-[118px] h-[118px] object-cover self-center mb-4"
          />

          <Text
            numberOfLines={2}
            className="text-[13px] font-semibold text-[#40434D] leading-[22px]"
          >
            {item.title}
          </Text>

          <Text className="text-[13px] font-[700] text-[#4A63FF] mt-2">
            {item.price}
          </Text>

          <View className="flex-row items-center mt-auto">
            <Text className="text-[14px] text-orange-400">★★★★☆</Text>

            <Text className="text-[13px] text-gray-400 ml-auto">
              ({item.reviews})
            </Text>
          </View>
        </View>
      </Animated.View>
    </View>
  );
};

export default function MostBookedSectio() {
  const scrollX = useSharedValue(0);

  return (
    <View className="mt-6 pl-[24px]">
      <Text className="text-[18px] font-semibold text-gray-900 mb-4 px-4">
        Most Booked Services
      </Text>

      <Animated.FlatList
        data={DATA}
        horizontal
        loop
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        scrollEventThrottle={16}
        onScroll={e => {
          scrollX.value = e.nativeEvent.contentOffset.x;
        }}
        renderItem={({ item, index }) => (
          <Card item={item} index={index} scrollX={scrollX} />
        )}
      />
    </View>
  );
}
