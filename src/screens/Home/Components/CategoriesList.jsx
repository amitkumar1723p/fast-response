import React, { useState } from 'react';
import {
  View,
  Text,
  Dimensions,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';


import { useGetCategoriesQuery } from '../../../redux/api/categoryApi';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { navigate } from '../../../navigation/navigationService';

import CategoryShimmer from "./CategoryShimmer";
const { width } = Dimensions.get('window');

const DEFAULT_COUNT = 2;

/* ---------------- Service Card (UNCHANGED UI) ---------------- */
const ServiceCard = ({ title, Image: ServiceImage, item }) => {



  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  // 🔥 IMAGE FIX
  const imageSource =
    item?.cardIcon && item?.cardIcon.trim() !== ""
      ? { uri: item.cardIcon }
      : {
        uri: "https://cdn-icons-png.flaticon.com/512/1048/1048949.png"
      };
  const handlePressIn = () => {
    scale.value = withSpring(0.95);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const optimizeCloudinary = (url) => {
    if (!url) return null;

    if (url.includes("res.cloudinary.com")) {
      return url.replace(
        "/upload/",
        "/upload/e_background_removal,w_200,h_200,c_pad,f_png,q_auto/"
      );
    }

    return url;
  };
  // 🔥 BOOK NOW
  const handleBookNow = () => {
    console.log(imageSource, "")


   
  };

return (
  <Animated.View
    style={[
      {
        width: width * 0.29,
        height: width * 0.29,
        marginRight: 12,
        marginBottom: 35,
        overflow: "visible"
      },
      animatedStyle
    ]}
  >

    {/* CARD */}
    <TouchableOpacity
     
      activeOpacity={0.9}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={{
       
        flex: 1,
        borderRadius: 20,
        backgroundColor: "#F8F9FF",
        borderWidth: 1,
        borderColor: "#D9DEFF",
        justifyContent: "flex-end",
        alignItems: "center",
        padding: 8,
        overflow: "visible",

        shadowColor: "#6C6FF5",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 6,
        
      
      }}
    >

      {/* 🔥 FLOATING BIG IMAGE */}
      <Image
        source={{ uri: optimizeCloudinary(item.cardIcon) }}
        resizeMode="contain"
        style={{
          width: 90,
          height: 90,
          
        

          shadowColor: "#000",
          shadowOffset: { width: 0, height: 15 },
          shadowOpacity: 0.35,
          shadowRadius: 20,
          elevation: 20
        }}
      />

      {/* TITLE */}
      <Text
        numberOfLines={2}
        style={{
          fontSize: 12,
          fontWeight: "600",
          textAlign: "center",
          color: "#1E1E1E",
          marginTop: 40,
          marginBottom: 8
        }}
      >
        {title}
      </Text>

      {/* 🔥 BUTTON INSIDE BORDER BOTTOM */}
      <TouchableOpacity
        onPress={handleBookNow}
        style={{
          width: "90%",
          borderRadius: 12,
          backgroundColor: "#6C6FF5",
          paddingVertical: 4,
          alignItems: "center",
          marginBottom: 5
        }}
      >
        <Text
          style={{
            color: "#fff",
            fontSize: 10,
            fontWeight: "600"
          }}
        >
          Book Now
        </Text>
      </TouchableOpacity>

    </TouchableOpacity>

  </Animated.View>
);

;
};





/* ---------------- Category Row ---------------- */
const CategoryRow = ({ category }) => {
  return (
    <View className="mb-6 px-[24px]">
      <View className="mb-3">
        <Text className="text-base font-bold">{category.title}</Text>
      </View>

      {/* Horizontal services (virtualized) */}
      <FlatList
        data={category.services}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <ServiceCard title={item.title} item={item} />
        )}
        windowSize={3}
        initialNumToRender={3}
        removeClippedSubviews={false}
      />
    </View>
  );
};

/* ---------------- Main Component ---------------- */
const CategoriesList = () => {
  const [showAll, setShowAll] = useState(false);

  const { data = [], isLoading } = useGetCategoriesQuery();

  const visibleData = showAll ? data : data.slice(0, DEFAULT_COUNT);
  if (isLoading) {
    return (
      <FlatList
        data={[1, 2]}
        keyExtractor={(item) => item.toString()}
        renderItem={() => <CategoryShimmer />}
        showsVerticalScrollIndicator={false}
      />
    );
  }

  return (
    <FlatList
      data={visibleData}
      keyExtractor={(item) => item._id}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <>
          {/* Banner */}
          <View className="m-4 rounded-2xl overflow-hidden m-[24px]">
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4',
              }}
              className="w-full h-36"
            />
            <View className="absolute top-3 left-3 bg-[#6C6FF5] px-4 py-1.5 rounded-full">
              <Text className="text-white font-semibold">
                Top Categories
              </Text>
            </View>
          </View>

          {/* Header */}
          <View className="flex-row justify-between items-center px-[24px] mb-4">
            <Text className="text-lg font-bold">All Categories</Text>

            <TouchableOpacity onPress={() => setShowAll(!showAll)}>
              <Text className="text-blue-600 font-semibold">
                {showAll ? 'Show Less' : 'Show More'}
              </Text>
            </TouchableOpacity>
          </View>
        </>
      }
      renderItem={({ item }) => <CategoryRow category={item} />}
      contentContainerStyle={{ paddingBottom: 24 }}
      initialNumToRender={2}
      windowSize={5}
      removeClippedSubviews={false}
    />
  );
};

export default CategoriesList;
