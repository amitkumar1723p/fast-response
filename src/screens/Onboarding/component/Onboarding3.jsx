import React from 'react';
import {
  View,
  Text,
  Dimensions,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { navigate } from '../../../navigation/navigationService';

import Onboarding3Img from '../assets/onboarding-3.svg';

const { width } = Dimensions.get('window');
const isTablet = width >= 768;

const Onboarding3 = ({ onFinish, isActiveBtn }) => {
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
          <Onboarding3Img
            width={isTablet ? 420 : width * 0.75}
            height={isTablet ? 420 : width * 0.75}
          />
        </View>

        <View className='flex-1 justify-between items-center px-3'>
          <View>
            {/* 🔹 TITLE */}
            <Text className="text-[24px] leading-[32px] text-black font-heading mt-8 mb-2 text-center">
              Welcome to Fast Response
            </Text>

            {/* 🔹 SUBTITLE */}
            <Text className="text-[14px] leading-[18px] text-gray-500 font-body text-center px-2">
              Make smart decisions! Set clear timelines for projects and celebrate
              your achievements!
            </Text>
          </View>
          {/* 🔹 PAGINATION */}
          <View className="flex-row items-center mt-10 mb-6">
            <View className="w-2 h-2 rounded-full bg-gray-300 mx-1" />
            <View className="w-2 h-2 rounded-full bg-gray-300 mx-1" />
            <View className="w-5 h-2 rounded-full bg-blue-600 mx-1" />
          </View>

          {/* 🔹 BUTTONS */}
          {/* <View className="w-full items-center mt-4 mb-6">
            <TouchableOpacity
              onPress={() => navigate('login')}
              style={{ width: isTablet ? 420 : width * 0.88 }}
              className={`${isActiveBtn ? 'bg-blue-600' : 'border border-blue-600'
                } py-4 rounded-full items-center mb-4`}
            >
              <Text
                className={`${isActiveBtn ? 'text-white' : 'text-blue-600'
                  } text-[15px] font-body`}
              >
                Next
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onFinish}
              style={{ width: isTablet ? 420 : width * 0.88 }}
              className={`${isActiveBtn ? 'border border-blue-600' : 'bg-blue-600'
                } py-4 rounded-full items-center`}
            >
              <Text
                className={`${isActiveBtn ? 'text-blue-600' : 'text-white'
                  } text-[15px] font-body`}
              >
                Skip
              </Text>
            </TouchableOpacity>
          </View> */}

        </View>

      </View>
    </ScrollView>
  );
};

export default Onboarding3;
