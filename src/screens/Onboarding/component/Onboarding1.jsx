import { View, Text, Pressable, Image, Dimensions } from 'react-native'
import React from 'react'

const Onboarding1 = ({ onNext }) => {
    const { width } = Dimensions.get("window");

    return (

        <>





            <View className="flex-1 bg-white items-center px-6 pt-12 gap-">

                {/* Title */}
                <Text className="text-xl font-bold text-black mb-6 text-[20px]">
                    Lorem Ipsum
                </Text> 

                {/* Illustration */}
                <Image


                    source={require('../assets/welcome.png')}
                    className="w-72 h-72 mb-8"
                    resizeMode="contain"
                />

                {/* Heading */}
                <Text className="text-2xl font-bold text-black-700 mb-3">
                    Fast Services
                </Text>

                {/* Description */}
                <Text className="text-center text-gray-600 text-base leading-6 mb-10">
                    Book trusted professionals for plumbing, cleaning, beauty, and more —
                    right to your doorstep. Track every step of your booking and get
                    instant updates from booking to completion.
                </Text>

                {/* Button */}
                <Pressable
                    className={`bg-blue-600  py-4 rounded-xl items-center`}
                    style={{ width: width * 0.9 }}
                    onPress={onNext}
                >
                    <Text className="text-white text-lg font-semibold">
                        Get Started
                    </Text>
                </Pressable>

            </View>



        </>

    )
}

export default Onboarding1