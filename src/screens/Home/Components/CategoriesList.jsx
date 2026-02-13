import React, { useState } from 'react';
import {
  View,
  Text,
  Dimensions,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';


import { useGetCategoriesQuery } from '../../../redux/api/categoryApi';


const { width } = Dimensions.get('window');

const DEFAULT_COUNT = 2;

/* ---------------- Service Card (UNCHANGED UI) ---------------- */
const ServiceCard = ({ title, Image: ServiceImage }) => {

  const imageSource =
    typeof ServiceImage === "string"
      ? { uri: ServiceImage }
      : ServiceImage;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      className="mr-4 items-center"
      style={{ width: width * 0.28 }}
    >
      <View className="w-full h-[90px] bg-white rounded-2xl mb-2 shadow-lg shadow-black/10 items-center justify-center">

        <Image
          source={imageSource}
          resizeMode="contain"
          className="w-full h-full"
        />

      </View>

      <Text className="text-center text-[13px] font-semibold">
        {title}
      </Text>

    </TouchableOpacity>
  );
};



/* ---------------- Category Row ---------------- */
const CategoryRow = ({ category }) => {
  return (
    <View className="mb-6 px-[24px]">
      <View className="mb-3">
        <Text className="text-base font-bold">{category.title}</Text>
      </View>

      {/* Horizontal services (virtualized) */}
      <FlatList
        data={category.services}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <ServiceCard title={item.title} Image={item?.cardIcon} />
        )}
        windowSize={3}
        initialNumToRender={3}
        removeClippedSubviews={false}
      />
    </View>
  );
};

/* ---------------- Main Component ---------------- */
const CategoriesList = () => {
  const [showAll, setShowAll] = useState(false);

  const { data = [], isLoading } = useGetCategoriesQuery();

  const visibleData = showAll ? data : data.slice(0, DEFAULT_COUNT);

  return (
    <FlatList
      data={visibleData}
      keyExtractor={(item) => item._id}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        <>
          {/* Banner */}
          <View className="m-4 rounded-2xl overflow-hidden m-[24px]">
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
            <Text className="text-lg font-bold">All Categories</Text>

            <TouchableOpacity onPress={() => setShowAll(!showAll)}>
              <Text className="text-blue-600 font-semibold">
                {showAll ? 'Show Less' : 'Show More'}
              </Text>
            </TouchableOpacity>
          </View>
        </>
      }
      renderItem={({ item }) => <CategoryRow category={item} />}
      contentContainerStyle={{ paddingBottom: 24 }}
      initialNumToRender={2}
      windowSize={5}
      removeClippedSubviews={false}
    />
  );
};

export default CategoriesList;
