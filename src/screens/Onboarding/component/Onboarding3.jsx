// import { View, Text } from 'react-native'
// import React from 'react'

// const Onboarding3 = () => {
//   return (
//     <View>
//       <Text>Onboarding3</Text>
//     </View>
//   )
// }

// export default Onboarding3








import React from 'react'



import { View, Text, Pressable, Image, Dimensions, TouchableOpacity } from 'react-native'
import { navigate } from '../../../navigation/navigationService';





const Onboarding3 = ({ onFinish, isActiveBtn }) => {

  const { width, height } = Dimensions.get("window");
  return (
    <View className="flex-1 items-center px-6">

      {/* Top Spacer */}
      <View className="h-10" />

      {/* Illustration */}
      <Image
        source={require("../assets/onboarding-3.png")}

        resizeMode="contain"
        style={{ width: width * 0.80, height: width * 0.80 }}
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
        <View className="w-2 h-2 rounded-full bg-gray-300 mx-1" />
        <View className="w-2 h-2 rounded-full bg-gray-300 mx-1" />
        <View className="w-5 h-2 rounded-full bg-blue-600 mx-1" />
      </View>


      <View className="mt-auto w-full items-center mb-6" >
        {/* Next Button */}

        <TouchableOpacity

          style={{ width: width * 0.9 }}
          onPress={() => {
            navigate('Location')
            // navigate('login')
            navigate("Auth", {
              screen: "login",
            });
          }}
          className={` border ${isActiveBtn ? "bg-blue-600 " : "border-blue-600 "} py-4 rounded-full items-center mb-4`}
        >
          <Text className={` ${isActiveBtn ? "text-white " : "text-blue-600"} text-[15px] font-body`}>
            Next
          </Text>
        </TouchableOpacity>

        {/* Skip */}
        <TouchableOpacity
          onPress={onFinish}
          className={`border ${isActiveBtn ? "border-blue-600" : "bg-blue-600"} py-4 rounded-full items-center mb-4`}
          style={{ width: width * 0.9 }}
        >
          <Text className={`${isActiveBtn ? "text-blue-600" : "  text-white"} text-[15px] font-body`}

          >
            Skip{ }
          </Text>
        </TouchableOpacity>
      </View>



    </View>
  );
}

export default Onboarding3
