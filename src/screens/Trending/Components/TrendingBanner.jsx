// screens/Trending/Components/TrendingBanner.js

import React, { useRef, useState, useEffect } from 'react';
import { View, Text, Dimensions, FlatList, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Image } from 'react-native';

import Banner1 from '../../Home/assets/Icon/banner1.jpeg'
import Banner2 from '../../Home/assets/Icon/banner2.jpeg'
import Banner3 from '../../Home/assets/Icon/banner3.png'
import ImageCarousel from '../../../components/Carousel/ImageCarousel';
// import Banner3 from '../assets/Icon/banner3.png'



const { width } = Dimensions.get('window');

/* 🔥 FAKE BANNER DATA */

// const BANNERS = [
//   {
//     id: '1',
//     title: 'Home repairs at\naffordable prices',
//     subtitle: 'Electricians, plumbers, carpenters',
//     button: 'Book now',
//     imageUrl: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837',
//   },
//   {
//     id: '2',
//     title: 'Trusted professionals\nat your doorstep',
//     subtitle: 'AC, Cleaning, Electrical',
//     button: 'Explore',
//     imageUrl: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39',
//   },
//   {
//     id: '3',
//     title: 'Fast & reliable\nhome services',
//     subtitle: 'Verified experts',
//     button: 'Get Started',
//     imageUrl: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115',
//   },
// ];

const BANNERS = [
  {
    id: "1",
    bannerImage: Banner1
  },
  {
    id: "2",
    bannerImage: Banner2
  },
  {
    id: "3",
    bannerImage: Banner3
  },




];


 

 

const TrendingBanner = () => {
 

 

  return (
    <View className="mt-3">

      {/* TITLE */}
      <Text className="text-[16px] font-semibold text-gray-900 px-[24px] mb-3">
        In the spotlight
      </Text>

   <ImageCarousel
  data={BANNERS}
  height={150}
/>

     
    </View>
  );
};

export default TrendingBanner;
