// screens/Trending/Components/TrendingRow.js

import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { useGetHomeServicesQuery } from '../../../redux/api/serviceApi';
const TrendingRow = ({ title, params }) => {
  const { data, isLoading, isError } = useGetHomeServicesQuery({
     isMostBooked: true,
  });

  if (isLoading) return null;
  if (isError || !data?.services?.length) return null;
 console.log(data ,"data")
  return (
    <View className="mt-6">
      <Text className="text-[18px] font-semibold text-gray-900 px-[24px] mb-4">
        {title}
      </Text>

      <FlatList
        data={data.services}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item._id}
        contentContainerStyle={{ paddingHorizontal: 24 }}
        renderItem={({ item }) => (
          <View className="w-[160px] mr-[16px] bg-white rounded-[14px] p-3">
            <Text className="text-sm font-semibold" numberOfLines={2}>
              {item.title}
            </Text>

            <Text className="text-[#4A63FF] font-bold mt-2">
              ₹{item.price}
            </Text>
          </View>
        )}
      />
    </View>
  );
};

export default TrendingRow;
