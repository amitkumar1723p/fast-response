import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

const PrimaryButton = ({ title = 'Continue', onPress, disabled }) => {
  return (
    <View className="px-4 pb-3 bg-white">
      <TouchableOpacity
        activeOpacity={0.8}
        disabled={disabled}
        onPress={onPress}
        className={`h-12 rounded-xl items-center justify-center ${
          disabled ? 'bg-blue-300' : 'bg-blue-600'
        }`}
      >
        <Text className="text-white font-heading text-base">
          {title}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default PrimaryButton;
