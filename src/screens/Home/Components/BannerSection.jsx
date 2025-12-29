import React, { useState } from "react";
import { View, Text, Image, Dimensions } from "react-native";
import Carousel from "react-native-reanimated-carousel";

const { width } = Dimensions.get("window");

const BANNERS = [
  {
    id: 1,
    title: "All type of service\nat affordable prices",
    subtitle: "Facial, Salon, Cleaning",
    // image: require("../../../assets/images/worker.png"),
  },
  {
    id: 2,
    title: "Book trusted\nprofessionals",
    subtitle: "AC, Plumbing, Electrical",
    // image: require("../../../assets/images/worker2.png"),
  },
];

const BannerSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <View className="mt-[12px] pb-[10px]">
      <Carousel
        width={width}
        height={160}
        autoPlay
        autoPlayInterval={3000}
        data={BANNERS}

        scrollAnimationDuration={800}
        onSnapToItem={(index) => setActiveIndex(index)}
        renderItem={({ item }) => (
          <View className="px-[24px] h-[141px]">
            <View className="bg-blue-600 rounded-2xl h-[160px] flex-row overflow-hidden">
              
              {/* LEFT CONTENT */}
              <View className="flex-1 px-4 justify-center">
                <Text className="text-white text-lg font-bold leading-6">
                  {item.title}
                </Text>

                <Text className="text-blue-100 text-sm mt-2">
                  {item.subtitle}
                </Text>

                <View className="mt-3 bg-black/30 self-start px-3 py-1.5 rounded-lg">
                  <Text className="text-white text-xs font-medium">
                    Book Now
                  </Text>
                </View>
              </View>

              {/* RIGHT IMAGE */}
              <Image
                source={item.image}
                resizeMode="contain"
                className="w-[120px] h-full"
              />
            </View>
          </View>
        )}
      />

      <View className="flex-row justify-center mt-3">
        {BANNERS.map((_, index) => (
          <View
            key={index}
            className={`h-1.5 rounded-full mx-1 ${
              activeIndex === index
                ? "w-6 bg-blue-600"
                : "w-2 bg-gray-300"
            }`}
          />
        ))}
      </View>
    </View>
  );
};

export default BannerSection;
