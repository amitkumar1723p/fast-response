import React, { useRef } from "react";
import {
  View,
  Text,
  Pressable,
  Animated,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useDispatch } from "react-redux";
// import { searchStarted } from "../../redux/slices/searchSlice";

import AcIcon from "../assets/Icon/acIcon.svg";
import PlumbingIcon from "../assets/Icon/Plumbing.svg";
import ElectricianIcon from "../assets/Icon/Electrical.svg";
import CleaningIcon from "../assets/Icon/Cleaning.svg";
import PestConstrol from "../assets/Icon/PestConstrol.svg";
import ThreeDIcon from '../../../components/ThreeDIcon'
import { searchStarted } from "../../../redux/slices/searchSlice";
import { useLazyGetServicesWithFiltersQuery } from "../../../redux/api/serviceApi";
const CATEGORIES = [
  { id: 1, title: "AC Repair", Icon: AcIcon, ParentCategory: 'HVAC' },
  { id: 2, title: "Plumbing", Icon: PlumbingIcon, ParentCategory: 'Plumbing' },
  { id: 3, title: "Electrician", Icon: ElectricianIcon, ParentCategory: 'Electrical' },
  // { id: 4, title: "Cleaning", Icon: CleaningIcon  , ParentCategory:''},
  // { id: 5, title: "Pest Control", Icon: PestConstrol  , ParentCategory:''},
];

const CategoryCard = ({ title, Icon, onPress, ParentCategory }) => {
  const scale = useRef(new Animated.Value(1)).current;
  const lift = useRef(new Animated.Value(0)).current;
  const [pressed, setPressed] = React.useState(false);
  const pressIn = () => {
     setPressed(true);
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 0.94,
        useNativeDriver: true,
      }),
      Animated.spring(lift, {
        toValue: -6,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const pressOut = () => {
    setPressed(false);
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
      Animated.spring(lift, {
        toValue: 0,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <Pressable
      onPressIn={pressIn}
      onPressOut={pressOut}
      onPress={onPress}
      className="max-w-[100px] w-full mb-4"
    >
      <Animated.View
        style={{
          transform: [{ scale }, { translateY: lift }],
        }}
        className="bg-[#EDEEF1] rounded-xl p-4 shadow-md items-center"
      >
        {/* 🔥 3D ICON */}
        {/* <View className="w-[45px] h-[45px] mb-3 items-center justify-center">
          <Icon width={45} height={45} />
        </View> */}
        <View className="w-[45px] h-[45px] items-center justify-center mb-3">
                 <ThreeDIcon Icon={Icon} size={45} active={pressed} />
        </View>

        <Text className="text-[12px] font-medium text-black text-center">
          {title}
        </Text>
      </Animated.View>
    </Pressable>
  );
};

const CategorySection = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  // const handleCategoryPress = (ParentCategory) => {
  //   // 🔹 same flow as SearchScreen
  //   dispatch(
  //     searchStarted({
  //       category: ParentCategory,
  //     })
  //   );

  //   navigation.navigate("MainTabs", {
  //     screen: "Categories",
  //     fromSearch: true,
  //   });
  // };
  const [triggerSearch] = useLazyGetServicesWithFiltersQuery();
  const handleSearch = (text, specialization = null) => {
    if (!text) return;

    const params = {
      category: text,
      ...(specialization && { specialization }),
    };

    // 🔹 1. save search params only

    dispatch(
      searchStarted({
        category: text,
        specialization,
        query: text,
      })
    );

    // 🔹 2. navigate immediately (UX fast)
    navigation.navigate("MainTabs", {
      screen: "Categories",
      params: {
        fromSearch: true,
      },
    });

    // 🔹 3. background API call (RTK cache)
    triggerSearch(params);
  };




  return (
    <View className="mt-6 bg-white">
      <Text className="text-[20px] font-semibold mb-4 mx-[20px]">
        Services
      </Text>

      <View className="flex-row flex-wrap justify-between px-[20px]">
        {CATEGORIES.map(({ id, title, Icon, ParentCategory }) => (
          <CategoryCard
            key={id}
            title={title}
            Icon={Icon}
            onPress={() => handleSearch(ParentCategory)}
            ParentCategory={ParentCategory}
          />
        ))}

        {/* 🔹 EXPLORE MORE */}
        <Pressable
        onPress={() => {
    // 1️⃣ Clear redux search state
    dispatch(
      searchStarted({
        category: null,
        query: null,
        specialization: null,
      })
    );

    // 2️⃣ Navigate with explicit fromSearch = false
    navigation.navigate("MainTabs", {
      screen: "Categories",
      params: {
        fromSearch: false, // 🔥 VERY IMPORTANT
        ExploreBtn:true
      },
    });
  }}
          className="w-[32%] bg-blue-600 rounded-xl p-4 mb-4 items-center justify-center"
        >
          <Text className="text-white font-semibold text-sm">
            Explore More
          </Text>
        </Pressable>


      </View>
    </View>
  );
};

export default CategorySection;




