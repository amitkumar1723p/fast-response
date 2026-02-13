// screens/Trending/Components/TrendingBanner.js

import React, { useRef, useState, useEffect } from 'react';
import { View, Text, Dimensions, FlatList } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Image } from 'react-native';
const { width } = Dimensions.get('window');

/* 🔥 FAKE BANNER DATA */
// const BANNERS = [
//   {
//     id: '1',
//     title: 'Home repairs at\naffordable prices',
//     subtitle: 'Electricians, plumbers, carpenters',
//     button: 'Book now',
//   },
//   {
//     id: '2',
//     title: 'Trusted professionals\nat your doorstep',
//     subtitle: 'AC, Cleaning, Electrical',
//     button: 'Explore',
//   },
//   {
//     id: '3',
//     title: 'Fast & reliable\nhome services',
//     subtitle: 'Verified experts',
//     button: 'Get Started',
//   },
// ];

const BANNERS = [
  {
    id: '1',
    title: 'Home repairs at\naffordable prices',
    subtitle: 'Electricians, plumbers, carpenters',
    button: 'Book now',
    imageUrl: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837',
  },
  {
    id: '2',
    title: 'Trusted professionals\nat your doorstep',
    subtitle: 'AC, Cleaning, Electrical',
    button: 'Explore',
    imageUrl: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39',
  },
  {
    id: '3',
    title: 'Fast & reliable\nhome services',
    subtitle: 'Verified experts',
    button: 'Get Started',
    imageUrl: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115',
  },
];

const AUTO_SCROLL_TIME = 3000;

const TrendingBanner = () => {
  const listRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  /* 🔁 AUTO SCROLL */
  useEffect(() => {
    const timer = setInterval(() => {
      const next = (activeIndex + 1) % BANNERS.length;
      listRef.current?.scrollToOffset({
        offset: next * width,
        animated: true,
      });
      setActiveIndex(next);
    }, AUTO_SCROLL_TIME);

    return () => clearInterval(timer);
  }, [activeIndex]);

  return (
    <View className="mt-3">

      {/* TITLE */}
      <Text className="text-[16px] font-semibold text-gray-900 px-[24px] mb-3">
        In the spotlight
      </Text>

      {/* BANNER CAROUSEL */}
      <FlatList
        ref={listRef}
        data={BANNERS}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(
            e.nativeEvent.contentOffset.x / width
          );
          setActiveIndex(index);
        }}
        renderItem={({ item }) => (
          <View style={{ width }} className="px-[24px]">
            <LinearGradient
              colors={['#3B82F6', '#2563EB']}
              className="h-[150px] rounded-[16px] flex-row overflow-hidden"
            >
              {/* LEFT CONTENT */}
              <View className="flex-1 p-4 justify-center">
                <Text className="text-white text-[15px] font-bold leading-6">
                  {item.title}
                </Text>

                <Text className="text-blue-100 text-[12px] mt-2">
                  {item.subtitle}
                </Text>

                <View className="mt-3 bg-black/30 self-start px-3 py-1.5 rounded-lg">
                  <Text className="text-white text-xs font-semibold">
                    {item.button}
                  </Text>
                </View>
              </View>

              {/* RIGHT FAKE IMAGE */}
              {/* <View className="w-[120px] h-full bg-white/20 items-center justify-center">
                <Text className="text-white text-xs opacity-70">
                  Image
                </Text>
              </View> */}
              <View className="w-[120px] h-full p-2">
                <Image
                   source={{ uri: item.imageUrl }}
                  resizeMode="cover"
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: 12,
                  }}
                />
              </View>

            </LinearGradient>
          </View>
        )}
      />

      {/* DOT INDICATOR */}
      <View className="flex-row justify-center mt-3">
        {BANNERS.map((_, i) => (
          <View
            key={i}
            className={`h-1.5 rounded-full mx-1 ${activeIndex === i
                ? 'w-6 bg-blue-600'
                : 'w-2 bg-gray-300'
              }`}
          />
        ))}
      </View>
    </View>
  );
};

export default TrendingBanner;
