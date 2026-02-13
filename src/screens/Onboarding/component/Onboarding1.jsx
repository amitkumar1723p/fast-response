import React from 'react';
import {
  View,
  Text,
  Dimensions,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import Onboarding1Img from '../assets/onboarding-1.svg';

const { width } = Dimensions.get('window');
const isTablet = width >= 768;

const Onboarding1 = ({ onNext, isActiveBtn, onFinish }) => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{
        flexGrow: 1,
        alignItems: 'center',

      }}
    >
      <View
        style={{

          maxWidth: 520,
          alignItems: 'center',
        }}
      >
        {/* 🔹 IMAGE */}
        <View style={{ marginTop: isTablet ? 60 : 40 }}>
          <Onboarding1Img
            width={isTablet ? 420 : width * 0.75}
            height={isTablet ? 420 : width * 0.75}
          />
        </View>

        <View className='flex-1 justify-between items-center px-3' >

          {/* 🔹 TEXT */}
          <View>

            <Text className="text-[24px] leading-[32px] text-black font-heading mt-8 mb-2 text-center">
              Welcome to Fast Response
            </Text>

            <Text className="text-[14px] leading-[18px] text-gray-500 font-body text-center px-2">
              Make smart decisions! Set clear timelines for projects and celebrate
              your achievements!
            </Text>

          </View>

          {/* 🔹 PAGINATION */}
          <View className="flex-row items-center mt-10 mb-6">
            <View className="w-5 h-2 rounded-full bg-blue-600 mx-1" />
            <View className="w-2 h-2 rounded-full bg-gray-300 mx-1" />
            <View className="w-2 h-2 rounded-full bg-gray-300 mx-1" />
          </View>

          {/* 🔹 BUTTONS */}
       
        </View>
      </View>
    </ScrollView>
  );
};

export default Onboarding1;
