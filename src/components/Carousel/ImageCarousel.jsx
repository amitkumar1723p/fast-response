import React, { useRef, useState, useEffect } from "react";
import { View, FlatList, Dimensions, Image, TouchableOpacity } from "react-native";

const { width } = Dimensions.get("window");

const AUTO_SCROLL_TIME = 3000;

const ImageCarousel = ({
  data = [],
  height = 160,
  onPressItem = () => {}
}) => {

  const listRef = useRef(null);
  const timerRef = useRef(null);
  const activeIndexRef = useRef(0);
const { width } = Dimensions.get("window");

const screenWidth = Dimensions.get("window").width;
const horizontalPadding = 32; // px-[16px] left + right
const isTablet = screenWidth >= 600;
const maxBannerWidth = isTablet
  ? 800   // tablet ke liye max limit
  : screenWidth - horizontalPadding;

const BANNER_RATIO = 1280 /660;
const bannerHeight = maxBannerWidth / BANNER_RATIO;
  const [activeIndex, setActiveIndex] = useState(0);

  /* 🔁 START AUTOPLAY */
  const startAutoPlay = () => {
    stopAutoPlay();

    timerRef.current = setInterval(() => {
      const next = (activeIndexRef.current + 1) % data.length;

      listRef.current?.scrollToOffset({
        offset: next * width,
        animated: true,
      });

      activeIndexRef.current = next;
      setActiveIndex(next);
    }, AUTO_SCROLL_TIME);
  };

  /* ⛔ STOP AUTOPLAY */
  const stopAutoPlay = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  /* ▶️ INIT */
  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, [activeIndex]);

  return (
    <View>

      <FlatList
        ref={listRef}
        data={data}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}

        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}

        onScrollBeginDrag={stopAutoPlay}

        onMomentumScrollEnd={(e) => {
          const index = Math.round(
            e.nativeEvent.contentOffset.x / width
          );
          activeIndexRef.current = index;
          setActiveIndex(index);
        }}

        renderItem={({ item }) => (
          <View style={{ width:screenWidth }} className="px-[16px]">
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => onPressItem(item)}
              style={{
                
        height: bannerHeight,
                height:bannerHeight,
                borderRadius: 20,
                backgroundColor: "red",
                overflow: "hidden"
              }}
            >
              <Image
                source={item?.bannerImage}
                resizeMode="stretch"
                style={{
                  width: "100%",
                  height: "100%",
                }}
              />
            </TouchableOpacity>
          </View>
        )}
      />

      {/* DOTS */}
      <View className="flex-row justify-center mt-3">
        {data.map((_, i) => (
          <View
            key={i}
            className={`h-1.5 rounded-full mx-1 ${
              activeIndex === i
                ? "w-6 bg-blue-600"
                : "w-2 bg-gray-300"
            }`}
          />
        ))}
      </View>

    </View>
  );
};

export default ImageCarousel;
