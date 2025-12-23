 
import React from 'react'



import { View, Text, Pressable, Image, Dimensions } from 'react-native'
 
 
   

 
const Onboarding2 = ({ onNext }) => {

   const { width , height } = Dimensions.get("window");
  return (
    <View className="flex-1 bg-white items-center px-6 justify-between">
    {/* Title and Image */}
    <View className="items-center mt-12">
        <Text className="text-2xl font-bold mb-6">Lorem Ipsum</Text>
        <Image
            source={require('../assets/welcome.png')}
            style={{ width: width * 0.7, height: height * 0.35 }}
            resizeMode="contain"
        />
    </View>

    {/* Text Content */}
    <View className="items-center px-4">
        <Text className="text-2xl font-bold mb-3">Fast Services</Text>
        <Text className="text-center text-gray-600 text-base leading-6 mb-6">
            Book trusted professionals for plumbing, cleaning, beauty, and more —
            right to your doorstep. Track every step of your booking and get
            instant updates from booking to completion.
        </Text>
    </View>

    {/* Button */}
    <Pressable
        className="bg-blue-600 py-4 rounded-xl items-center mb-12"
        style={{ width: width * 0.9 }}
        onPress={onNext}
    >
        <Text className="text-white text-lg font-semibold">Get Started</Text>
    </Pressable>
</View>

  )
}

export default Onboarding2