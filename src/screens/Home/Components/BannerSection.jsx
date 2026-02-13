 


import React, { useEffect, useRef, useState } from "react";
import { View, Text, Dimensions, FlatList, Image } from "react-native";
import BannerImg from "../assets/Icon/BannerImg.svg";
 

const { width } = Dimensions.get("window");

/* ================= BANNER DATA (UNIQUE IDS) ================= */
// const BANNERS = [
//   {
//     id: "1",
//     title: "All type of service\nat affordable prices",
//     subtitle: "Facial, Salon, Cleaning",
//     image: <BannerImg />,
//   },
//   {
//     id: "2",
//     title: "Book trusted\nprofessionals",
//     subtitle: "AC, Plumbing, Electrical",
//     image: <BannerImg />,
//   },
//   {
//     id: "3",
//     title: "Verified experts\nat your doorstep",
//     subtitle: "Repair, Installation",
//     image: <BannerImg />,
//   },
//   {
//     id: "4",
//     title: "Fast & reliable services",
//     subtitle: "Home, Office, Repair",
//     image: <BannerImg />,
//   },
// ];

// const BANNERS = [
//   {
//     id: "1",
//     title: "All type of service\nat affordable prices",
//     subtitle: "Facial, Salon, Cleaning",
//     image: (
//       <Image
//         source={{
//           uri: "https://images.unsplash.com/photo-1581578731548-c64695cc6952",
//         }}
//         resizeMode="contain"
//         style={{ width: "100%", height: "100%" }}
//       />
//     ),
//   },
//   {
//     id: "2",
//     title: "Book trusted\nprofessionals",
//     subtitle: "AC, Plumbing, Electrical",
//     image: (
//       <Image
//         source={{
//           uri: "https://images.unsplash.com/photo-1599619351208-3e6c839d6828",
//         }}
//         resizeMode="contain"
//         style={{ width: "100%", height: "100%" }}
//       />
//     ),
//   },
//   {
//     id: "3",
//     title: "Verified experts\nat your doorstep",
//     subtitle: "Repair, Installation",
//     image: (
//       <Image
//         source={{
//           uri: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
//         }}
//         resizeMode="contain"
//         style={{ width: "100%", height: "100%" }}
//       />
//     ),
//   },
// ];
// const BANNERS = [
//   {
//     id: "1",
//     title: "Expert Electrical\nservices at home",
//     subtitle: "Wiring, Switches, Repairs",
//     image: (
//       <Image
//         source={{ uri: "https://images.unsplash.com/photo-1581092160562-40aa08e78837" }}
//         resizeMode="cover"
//         style={{ width: "100%", height: "100%", borderRadius: 12 }}
//       />
//     ),
//   },
//   {
//     id: "2",
//     title: "Professional Plumbing\nsolutions",
//     subtitle: "Leakage, Fittings, Bathroom",
//     image: (
//       <Image
//         source={{ uri: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39" }}
//         resizeMode="cover"
//         style={{ width: "100%", height: "100%", borderRadius: 12 }}
//       />
//     ),
//   },
//   {
//     id: "3",
//     title: "Skilled Carpentry\nwork",
//     subtitle: "Furniture, Doors, Repairs",
//     image: (
//       <Image
//         source={{ uri: "https://images.unsplash.com/photo-1600585152220-90363fe7e115" }}
//         resizeMode="cover"
//         style={{ width: "100%", height: "100%", borderRadius: 12 }}
//       />
//     ),
//   },
//   {
//     id: "4",
//     title: "Automobile\nassistance",
//     subtitle: "Car Repair, Service",
//     image: (
//       <Image
//         source={{ uri: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e" }}
//         resizeMode="cover"
//         style={{ width: "100%", height: "100%", borderRadius: 12 }}
//       />
//     ),
//   },
//   {
//     id: "5",
//     title: "Home & Office\nSecurity",
//     subtitle: "CCTV, Locks, Safety",
//     image: (
//       <Image
//         source={{ uri: "https://images.unsplash.com/photo-1581090700227-1e37b190418e" }}
//         resizeMode="cover"
//         style={{ width: "100%", height: "100%", borderRadius: 12 }}
//       />
//     ),
//   },
// ];



const BANNERS = [
  {
    id: "1",
    title: "Expert Electrical\nservices at home",
    subtitle: "Wiring, Switches, Repairs",
    image: (
      <Image
        source={{ uri: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4" }}
        resizeMode="cover"
        style={{ width: "100%", height: "100%", borderRadius: 12 }}
      />
    ),
  },
  {
    id: "2",
    title: "Professional Plumbing\nsolutions",
    subtitle: "Leakage, Fittings, Bathroom",
    image: (
      <Image
       source={{ uri: "https://images.unsplash.com/photo-1581578731548-c64695cc6952" }}
        resizeMode="cover"
        style={{ width: "100%", height: "100%", borderRadius: 12 }}
      />
    ),
  },
  {
    id: "3",
    title: "Skilled Carpentry\nwork",
    subtitle: "Furniture, Doors, Repairs",
    image: (
      <Image
        source={{ uri: "https://images.unsplash.com/photo-1562259949-e8e7689d7828" }}
        resizeMode="cover"
        style={{ width: "100%", height: "100%", borderRadius: 12 }}
      />
    ),
  },
  {
    id: "4",
    title: "Automobile\nassistance",
    subtitle: "Car Repair, Service",
    image: (
      <Image
        source={{ uri: "https://images.unsplash.com/photo-1503376780353-7e6692767b70" }}
        resizeMode="cover"
        style={{ width: "100%", height: "100%", borderRadius: 12 }}
      />
    ),
  },
  {
    id: "5",
    title: "Home & Office\nSecurity",
    subtitle: "CCTV, Locks, Safety",
    image: (
      <Image
        source={{ uri: "https://images.unsplash.com/photo-1558002038-1055907df827" }}
        resizeMode="cover"
        style={{ width: "100%", height: "100%", borderRadius: 12 }}
      />
    ),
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
       <View className="w-[175px] h-full p-3">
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

