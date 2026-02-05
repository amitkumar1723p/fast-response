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

const Onboarding3 = ({ onFinish, isActiveBtn }) => {
  const { width } = Dimensions.get('window');
  const isTablet = width >= 768;

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{
        flexGrow: 1,
        alignItems: 'center',
        
      }}
    >
      <View className="flex-1 items-center px-6 w-full">
        <View
          style={{
         
            maxWidth: 520,
            alignItems: 'center',
            flex: 1,
          }}
        >
          <View className="h-10" />

          {/* Image */}
          <View className="mb-8">
            <Onboarding3Img
              width={isTablet ? 420 : width * 0.75}
              height={isTablet ? 420 : width * 0.75}
            />
          </View>

          {/* Title */}
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            className="text-[24px] leading-[32px] text-black font-heading mb-2"
          >
            Welcome to Fast Response
          </Text>

          {/* Subtitle */}
          <Text className="text-[14px] leading-[18px] text-gray-500 font-body text-center">
            Make smart decisions! Set clear timelines for projects and celebrate
            your achievements!
          </Text>

          {/* Pagination */}
          <View
            className="flex-row items-center"
            style={{ marginTop: isTablet ? 24 : 'auto' }}
          >
            <View className="w-2 h-2 rounded-full bg-gray-300 mx-1" />
            <View className="w-2 h-2 rounded-full bg-gray-300 mx-1" />
            <View className="w-5 h-2 rounded-full bg-blue-600 mx-1" />
          </View>

          {/* Buttons */}
          <View
            className="w-full items-center mb-6"
            style={{ marginTop: isTablet ? 24 : 'auto' }}
          >
            <TouchableOpacity
              style={{ width: isTablet ? 420 : width * 0.88 }}
              onPress={() => navigate('login')}
              className={`${
                isActiveBtn ? 'bg-blue-600' : 'border border-blue-600'
              } py-4 rounded-full items-center mb-4`}
            >
              <Text
                className={`${
                  isActiveBtn ? 'text-white' : 'text-blue-600'
                } text-[15px] font-body`}
              >
                Next
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onFinish}
              style={{ width: isTablet ? 420 : width * 0.88 }}
              className={`${
                isActiveBtn ? 'border border-blue-600' : 'bg-blue-600'
              } py-4 rounded-full items-center mb-4`}
            >
              <Text
                className={`${
                  isActiveBtn ? 'text-blue-600' : 'text-white'
                } text-[15px] font-body`}
              >
                Skip
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default Onboarding3;
