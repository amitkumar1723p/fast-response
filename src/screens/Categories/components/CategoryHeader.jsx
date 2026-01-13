import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { scale, verticalScale } from '../../../utils/responsive';
import TopSearchBar from '../../Home/Components/TopSearchBar';

const CategoryHeader = () => {
  return (
    <SafeAreaView
      className="bg-blue-600 rounded-bl-[16px] rounded-br-[16px]"
      style={{
        paddingHorizontal: scale(16),
        paddingBottom: verticalScale(10),
      }}
    >
      <View
        className="flex-row items-center justify-between"
        style={{ marginTop: verticalScale(10) }}
      >
        <View className="flex-row flex-1 items-start">
          <View >
            <TopSearchBar />
          </View>
        </View>

        {/* 🔔 Actions */}
        <View className="flex-row items-center">
          <TouchableOpacity style={{ marginLeft: scale(14) }}>
            <Icon name="notifications-outline" size={scale(22)} color="white" />
          </TouchableOpacity>

          <TouchableOpacity style={{ marginLeft: scale(14) }}>
            <Icon name="person-circle-outline" size={scale(30)} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CategoryHeader;
