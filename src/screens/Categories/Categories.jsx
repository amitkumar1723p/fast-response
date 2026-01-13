  import React, { useMemo, useState, useCallback } from 'react';
  import { View, Text, FlatList, ActivityIndicator } from 'react-native';

  import { useGetCategoriesQuery } from '../../redux/api/categoryApi';
  import { useGetServicesWithFiltersQuery } from '../../redux/api/serviceApi';

  import CategoryHeader from './components/CategoryHeader';
  import CategoryItem from './components/CategoryItem';
  import ServiceCard from './components/ServiceCard';

  const CATEGORY_ITEM_HEIGHT = 64;

  const CategoriesScreen = () => {
    const [activeCategory, setActiveCategory] = useState('all');
 


    const { data: categoriesData = [], isLoading: categoriesLoading } =
      useGetCategoriesQuery();

    const allCategories = useMemo(
      () => [{ category: 'all' }, ...categoriesData],
      [categoriesData]
    );

    const { data: servicesData = [], isLoading: servicesLoading } =
      useGetServicesWithFiltersQuery(
        activeCategory === 'all' ? {} : { category: activeCategory }
      );

    const onCategoryPress = useCallback((category) => {
      setActiveCategory(category);
    }, []);

    if (categoriesLoading || servicesLoading) {
      return (
        <View className="flex-1 justify-center items-center bg-white">
          <ActivityIndicator size="large" color="#2563EB" />
        </View>
      );
    }

    return (
      <View className="flex-1 bg-gray-100">
        {/* 🔹 Top Search Header */}
        <CategoryHeader />

        <View className="flex-row flex-1">
          {/* 🔹 LEFT CATEGORY LIST */}
          <View className="w-[26%] bg-gray-50 border-r border-gray-200">
            <FlatList
              data={allCategories}
              keyExtractor={(item) => item.category}
              renderItem={({ item }) => (
                <CategoryItem
                  item={item}
                  activeCategory={activeCategory}
                  onPress={onCategoryPress}
                />
              )}
              getItemLayout={(_, index) => ({
                length: CATEGORY_ITEM_HEIGHT,
                offset: CATEGORY_ITEM_HEIGHT * index,
                index,
              })}
              initialNumToRender={10}
              maxToRenderPerBatch={10}
              windowSize={5}
              showsVerticalScrollIndicator={false}
            />
          </View>

          {/* 🔹 RIGHT SERVICES GRID */}
          <View className="w-[74%] px-3 pt-3">
            <FlatList
              data={servicesData}
              keyExtractor={(item) => item._id}
              numColumns={2}
              columnWrapperStyle={{
                justifyContent: 'space-between',
                marginBottom: 14,
              }}
              renderItem={({ item }) => <ServiceCard item={item} />}
              initialNumToRender={6}
              maxToRenderPerBatch={6}
              windowSize={7}
              removeClippedSubviews
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={
                <Text className="text-center mt-20 text-gray-500">
                  No services found
                </Text>
              }
            />
          </View>
        </View>
      </View>
    );
  };

  export default CategoriesScreen;






 