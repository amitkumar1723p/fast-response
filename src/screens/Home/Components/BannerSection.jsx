// import React, { useState } from "react";
// import { View, Text, Image, Dimensions } from "react-native";
// import Carousel from "react-native-reanimated-carousel";
// import BannerImg from '../assets/Icon/BannerImg.svg'


// const { width } = Dimensions.get("window");

// const BANNERS = [
//   {
//     id: 1,
//     title: "All type of service\nat affordable prices",
//     subtitle: "Facial, Salon, Cleaning",
//     image: <BannerImg />,
//   },
//   {
//     id: 2,
//     title: "Book trusted\nprofessionals",
//     subtitle: "AC, Plumbing, Electrical",
//     image: <BannerImg  />,
//   },
// ];

// const BannerSection = () => {
//   const [activeIndex, setActiveIndex] = useState(0);

//   return (
//     <View className="mt-[12px] pb-[10px]">
//       <Carousel
//         width={width}
//         height={160}
//         autoPlay
//         autoPlayInterval={3000}
//         data={BANNERS}

//         scrollAnimationDuration={800}
//         onSnapToItem={(index) => setActiveIndex(index)}
        
//         renderItem={({ item }) => (
//           <View className="px-[24px] h-[141px]">
//             <View className="bg-blue-600 rounded-2xl h-[160px] flex-row overflow-hidden">
              
//               {/* LEFT CONTENT */}
//               <View className="flex-1 px-4 pr-[0] justify-center">
//                 <Text className="text-white text-[14px] font-[600] font-bold leading-6">
//                   {item.title}
//                 </Text>

//                 <Text className="text-blue-100 text-sm mt-2">
//                   {item.subtitle}
//                 </Text>

//                 <View className="mt-3 bg-black/30 self-start px-3 py-1.5 rounded-lg">
//                   <Text className="text-white text-xs font-medium">
//                     Book Now
//                   </Text>
//                 </View>
//               </View>

//               {/* RIGHT IMAGE */}
//               <View className="w-[175px]  h-full">
//               {
//                 item.image
//               }
//               </View>
             
//             </View>
//           </View>
//         )}
//       />

//       <View className="flex-row justify-center mt-3">
//         {BANNERS.map((_, index) => (
//           <View
//             key={index}
//             className={`h-1.5 rounded-full mx-1 ${
//               activeIndex === index
//                 ? "w-6 bg-blue-600"
//                 : "w-2 bg-gray-300"
//             }`}
//           />
//         ))}
//       </View>
//     </View>
//   );
// };

// export default BannerSection;


import React, { useEffect, useRef, useState } from "react";
import { View, Text, Dimensions, FlatList } from "react-native";
import BannerImg from "../assets/Icon/BannerImg.svg";

const { width } = Dimensions.get("window");

/* ================= BANNER DATA (UNIQUE IDS) ================= */
const BANNERS = [
  {
    id: "1",
    title: "All type of service\nat affordable prices",
    subtitle: "Facial, Salon, Cleaning",
    image: <BannerImg />,
  },
  {
    id: "2",
    title: "Book trusted\nprofessionals",
    subtitle: "AC, Plumbing, Electrical",
    image: <BannerImg />,
  },
  {
    id: "3",
    title: "Verified experts\nat your doorstep",
    subtitle: "Repair, Installation",
    image: <BannerImg />,
  },
  {
    id: "4",
    title: "Fast & reliable services",
    subtitle: "Home, Office, Repair",
    image: <BannerImg />,
  },
];

const AUTO_PLAY_INTERVAL = 3000;

const BannerSection = () => {
  const listRef = useRef(null);
  const activeIndexRef = useRef(0); // 🔥 no re-render index
  const timerRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0); // only for dots

  /* ================= START AUTOPLAY ================= */
  const startAutoPlay = () => {
    stopAutoPlay();

    timerRef.current = setInterval(() => {
      const nextIndex =
        (activeIndexRef.current + 1) % BANNERS.length;

      listRef.current?.scrollToOffset({
        offset: nextIndex * width,
        animated: true,
      });

      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);
    }, AUTO_PLAY_INTERVAL);
  };

  /* ================= STOP AUTOPLAY ================= */
  const stopAutoPlay = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  /* ================= INIT AUTOPLAY ================= */
  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, []);

  return (
    <View className="pt-[12px] pb-[10px] bg-[#EDEEF1]">
      {/* ================= HORIZONTAL BANNER LIST ================= */}
      <FlatList
        ref={listRef}
        data={BANNERS}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={width}
        snapToAlignment="start"
        scrollEventThrottle={16}

        /* 🔥 SMOOTH SCROLL CALCULATION */
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}

        /* 🔹 Pause autoplay when user starts swiping */
        onScrollBeginDrag={stopAutoPlay}

        /* 🔹 Update index + resume autoplay after swipe */
        onMomentumScrollEnd={(e) => {
          const index = Math.round(
            e.nativeEvent.contentOffset.x / width
          );

          activeIndexRef.current = index;
          setActiveIndex(index);
          startAutoPlay();
        }}

        renderItem={({ item }) => (
          <View style={{ width }} className="px-[24px] ">
            <View className="bg-blue-600 rounded-2xl h-[160px] flex-row overflow-hidden">
              {/* LEFT CONTENT */}
              <View className="flex-1 px-4 justify-center">
                <Text className="text-white text-[14px] font-bold leading-6">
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
              <View className="w-[175px] h-full">
                {item.image}
              </View>
            </View>
          </View>
        )}
      />

      {/* ================= DOT INDICATORS ================= */}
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

