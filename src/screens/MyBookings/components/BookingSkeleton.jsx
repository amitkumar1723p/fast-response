import React from 'react';
import { View, FlatList } from 'react-native';

const SkeletonCard = () => (
  <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm w-full">
    <View className="h-4 bg-gray-200 rounded w-2/3 mb-3" />
    <View className="h-3 bg-gray-200 rounded w-1/3 mb-2" />
    <View className="h-3 bg-gray-200 rounded w-1/2 mb-4" />
    <View className="h-2 bg-gray-200 rounded mb-4" />
    <View className="h-10 bg-gray-200 rounded-xl" />
  </View>
);

const BookingSkeleton = ({ columns }) => {
  return (
    <View className="px-4 pt-4">
      <FlatList
        data={[1, 2, 3, 4, 5, 6]}
        key={columns}
        numColumns={columns}
        renderItem={() => <SkeletonCard />}
        keyExtractor={(_, i) => i.toString()}
        columnWrapperStyle={
          columns > 1 && { justifyContent: 'space-between' }
        }
         showsVerticalScrollIndicator={false}  // 👈 ADD THIS
      />
    </View>
  );
};

export default BookingSkeleton;
