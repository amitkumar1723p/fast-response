// import { View, Text, Pressable, Image, Dimensions } from 'react-native'
// import React from 'react'

// const Onboarding1 = ({ onNext }) => {
//     const { width } = Dimensions.get("window");

//     return (

//         <>





//             <View className="flex-1  items-center px-6 pt-12 gap-">

//                 {/* Title */}
//                 <Text className="text-xl font-bold text-black mb-6 text-[20px]">
//                     Lorem Ipsum
//                 </Text>

//                 {/* Illustration */}
//                 <Image


//                     source={require('../assets/welcome.png')}
//                     className="w-72 h-72 mb-8"
//                     resizeMode="contain"
//                 />

//                 {/* Heading */}
//                 <Text className="text-2xl font-bold text-black-700 mb-3">
//                     Fast Services
//                 </Text>

//                 {/* Description */}
//                 <Text className="text-center text-gray-600 text-base leading-6 mb-10">
//                     Book trusted professionals for plumbing, cleaning, beauty, and more —
//                     right to your doorstep. Track every step of your booking and get
//                     instant updates from booking to completion.
//                 </Text>

//                 {/* Button */}
//                 <Pressable
//                     className={`bg-blue-600  py-4 rounded-xl items-center`}
//                     style={{ width: width * 0.9 }}
//                     onPress={onNext}
//                 >
//                     <Text className="text-white text-lg font-semibold">
//                         Get Started
//                     </Text>
//                 </Pressable>

//             </View>



//         </>

//     )
// }

// export default Onboarding1

import { View, Text, Pressable, Image, Dimensions } from "react-native";
import React from "react";

const { width } = Dimensions.get("window");

const Onboarding1 = ({ onNext }) => {
    return (
        <View className="flex-1 items-center px-6">

            {/* Top Spacer */}
            <View className="h-10" />

            {/* Illustration */}
            <Image
                source={require("../assets/onboarding-1.png")}
                resizeMode="contain"
                style={{ width: width * 0.75, height: width * 0.75 }}
                className="mb-8"
            />


            {/* Title */}
            <Text
                numberOfLines={1}
                adjustsFontSizeToFit
                className="text-[24px] leading-[32px] tracking-[0px] text-black font-heading mb-2 whitespace-nowrap"
            >

                Welcome to Fast Response
            </Text>

            {/* Subtitle */}



            <Text

                className="text-[14px]  leading-[18px]  tracking-[0px]  text-gray-500  font-body">
                Make smart decisions! Set clear timelines for projects and celebrate
                your achievements!
            </Text>




            {/* Pagination Dots */}
            <View className="flex-row items-center mt-auto"  >
                <View className="w-5 h-2 rounded-full bg-blue-600 mx-1" />
                <View className="w-2 h-2 rounded-full bg-gray-300 mx-1" />
                <View className="w-2 h-2 rounded-full bg-gray-300 mx-1" />
            </View>


            <View className="mt-auto w-full items-center mb-6" >
                {/* Next Button */}
                <Pressable
                    style={{ width: width * 0.9 }}
                    onPress={onNext}
                    className={` bg-blue-600 py-4 rounded-full items-center mb-4`}
                >
                    <Text className="text-white text-[16px] font-body">
                        Next
                    </Text>
                </Pressable>

                {/* Skip */}
                <Pressable
                    className="border border-blue-600  py-4 rounded-full items-center mb-4"
                    style={{ width: width * 0.9 }}
                >
                    <Text className="text-blue-600 text-[15px] font-body">
                        Skip
                    </Text>
                </Pressable>
            </View>



        </View>
    );
};

export default Onboarding1;

