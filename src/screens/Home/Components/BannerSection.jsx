


import React, { useEffect, useRef, useState } from "react";
import { View, Text, Dimensions, FlatList, Image, TouchableOpacity } from "react-native";
import BannerImg from "../assets/Icon/BannerImg.svg";
import Banner1 from '../assets/Icon/banner1.jpeg'
import Banner2 from '../assets/Icon/banner2.jpeg'
import Banner3 from '../assets/Icon/banner3.png'
import Banner4 from '../assets/Icon/banner4.png'
import Banner5 from '../assets/Icon/banner5.png'
import Banner6 from '../assets/Icon/banner6.png'
import Banner8 from '../assets/Icon/banner8.png'
import Banner7 from '../assets/Icon/banner7.png'
import ImageCarousel from "../../../components/Carousel/ImageCarousel";
const { width } = Dimensions.get("window");







const BANNERS = [
  // {
  //   id: "1",
  //   bannerImage: Banner1
  // },
  // {
  //   id: "2",
  //   bannerImage: Banner2
  // },
  // {
  //   id: "3",
  //   bannerImage: Banner3
  // }, 
  
  {
    id: "1",
    bannerImage: Banner4
  },
  {
    id: "2",
    bannerImage: Banner5
  },
  {
    id: "3",
    bannerImage: Banner6
  },
  {
    id: "4",
    bannerImage: Banner7
  },
   {
    id: "5",
    bannerImage: Banner8
  },



];



const BannerSection = () => {






  return (
    <View className="pt-[12px] pb-[10px] bg-[#EDEEF1]">
      {/* ================= HORIZONTAL BANNER LIST ================= */}

      <ImageCarousel
        data={BANNERS}
        height={160}
      />

    </View>
  );
};

export default BannerSection;

