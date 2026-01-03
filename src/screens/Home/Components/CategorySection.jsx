import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

import AcIcon from "../assets/Icon/acIcon.svg";
import PlumbingIcon from "../assets/Icon/Plumbing.svg";
import ElectricianIcon from "../assets/Icon/Electrical.svg";
import CleaningIcon from "../assets/Icon/Cleaning.svg";
import PestConstrol from "../assets/Icon/PestConstrol.svg";


const CATEGORIES = [
  {
    id: 1,
    title: "AC Repair",
    Icon: AcIcon,
  },
  {
    id: 2,
    title: "Plumbing",
    Icon: PlumbingIcon,
  },
  {
    id: 3,
    title: "Electrician",
    Icon: ElectricianIcon,
  },
  {
    id: 4,
    title: "Cleaning",
    Icon: CleaningIcon,
  },
   {
    id: 4,
    title: "Pest Control",
    Icon: PestConstrol,
  },
];

const CategorySection = () => {
  return (
    <View className="mt-6  bg-white">
    
      <Text className="text-lg  text-[#000000] text-[20px] font-[600] mb-4 mx-[20px]">
        Services
      </Text>


      <View className="flex-row flex-wrap justify-between px-[20px]">
        {CATEGORIES.map(({ id, title, Icon }) => (
          <TouchableOpacity
            key={id}
            activeOpacity={0.85}
            className=" max-w-[100px] w-full bg-[#EDEEF1] rounded-xl p-4 mb-4 shadow-sm items-center"
          >
            <View className="w-[45px] h-[45px] rounded-full  items-center justify-center mb-3">
              <Icon width={45} height={45} color="#2563EB" />
            </View>

            <Text className="text-[12px] font-medium text-[#000000] text-center">
              {title}
            </Text>
          </TouchableOpacity>
        ))}


        <TouchableOpacity
          activeOpacity={0.9}
          className="w-[32
          %] bg-blue-600 rounded-xl p-4 mb-4 items-center justify-center"
        >
          
          <Text className="text-white font-semibold text-sm mt-2">
            Explore More
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CategorySection;
