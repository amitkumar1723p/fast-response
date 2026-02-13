import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  useWindowDimensions,
} from 'react-native';

import { navigate } from '../../../navigation/navigationService';
import { useGetCategoriesQuery } from '../../../redux/api/categoryApi';

const DEFAULT_COUNT = 2;

///////////////////////////////////////////////////////////////
// 🔥 GRID SERVICE CARD
///////////////////////////////////////////////////////////////
const GridServiceCard = ({ item, cardWidth }) => {

  const imageSource =
    typeof item?.cardIcon === "string"
      ? { uri: item.cardIcon }
      : item.cardIcon;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() =>
        navigate("category-services", {
          service: item,
        })
      }
      style={{ width: cardWidth, marginBottom: 20 }}
      className="items-center"
    >

      {/* Card */}
      <View
        style={{ width: cardWidth, height: 90 }}
        className="bg-gray-200 rounded-2xl border border-blue-300 items-center justify-center"
      >
        <Image
          source={imageSource}
          resizeMode="contain"
          className="w-10 h-10"
        />
      </View>

      {/* Title */}
      <Text className="text-center text-[13px] font-semibold mt-2">
        {item.title}
      </Text>

    </TouchableOpacity>
  );
};

///////////////////////////////////////////////////////////////
// 🔥 CATEGORY ROW
///////////////////////////////////////////////////////////////
const CategoryRow = ({ category }) => {

  const { width, height } = useWindowDimensions();

  // 📱 Tablet detect
  const isTablet = width >= 600;

  // 🔥 Columns Fix
  const numColumns = isTablet ? 5 : 3;

  // 🔥 CARD WIDTH CALCULATION
  // Padding = 24 + 24 = 48
  // Gap between = 8px
  const cardWidth =
    (width - 48 - (numColumns - 1) * 8) / numColumns;

  return (
    <View className="mb-6 px-[24px]">

      {/* Category Title */}
      <Text className="text-base font-bold mb-3">
        {category.title}
      </Text>

      {/* GRID */}
      <FlatList
        data={category.services}

        key={numColumns} // 🔥 IMPORTANT FOR ROTATION

        numColumns={numColumns}

        keyExtractor={(item) => item._id}

        columnWrapperStyle={{
          justifyContent: "space-between",
        }}

        renderItem={({ item }) => (
          <GridServiceCard
            item={item}
            cardWidth={cardWidth}
          />
        )}

        scrollEnabled={false}
      />
    </View>
  );
};

///////////////////////////////////////////////////////////////
// 🔥 MAIN COMPONENT
///////////////////////////////////////////////////////////////
const CategoriesList = () => {

  const [showAll, setShowAll] = useState(false);

  const { data = [] } = useGetCategoriesQuery();

  const visibleData = showAll
    ? data
    : data.slice(0, DEFAULT_COUNT);

  return (
    <FlatList
      data={visibleData}
      keyExtractor={(item) => item._id}
      showsVerticalScrollIndicator={false}

      ListHeaderComponent={
        <>
          {/* Banner */}
          <View className="m-[24px] rounded-2xl overflow-hidden">
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4',
              }}
              className="w-full h-36"
            />
            <View className="absolute top-3 left-3 bg-[#6C6FF5] px-4 py-1.5 rounded-full">
              <Text className="text-white font-semibold">
                Top Categories
              </Text>
            </View>
          </View>

          {/* Header */}
          <View className="flex-row justify-between items-center px-[24px] mb-4">
            <Text className="text-lg font-bold">
              All Categories
            </Text>

            <TouchableOpacity
              onPress={() => setShowAll(!showAll)}
            >
              <Text className="text-blue-600 font-semibold">
                {showAll ? 'Show Less' : 'Show More'}
              </Text>
            </TouchableOpacity>
          </View>
        </>
      }

      renderItem={({ item }) => (
        <CategoryRow category={item} />
      )}

      contentContainerStyle={{ paddingBottom: 24 }}
    />
  );
};

export default CategoriesList;
