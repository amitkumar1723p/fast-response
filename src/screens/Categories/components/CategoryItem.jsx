import React, { memo } from 'react';
import { Text, TouchableOpacity } from 'react-native';

const CategoryItem = ({ item, activeCategory, onPress }) => {
  const isActive = activeCategory === item.category;

  return (
    <TouchableOpacity
      onPress={() => onPress(item.category)}
      className={`h-16 px-3 justify-center border-b border-gray-200 ${
        isActive ? 'bg-blue-600' : 'bg-gray-50'
      }`}
    >
      <Text
        numberOfLines={2}
        className={`text-[13px] ${
          isActive ? 'text-white font-semibold' : 'text-gray-800'
        }`}
      >
        {item.category === 'all' ? 'All Services' : item.category}
      </Text>
    </TouchableOpacity>
  );
};

export default memo(CategoryItem);
