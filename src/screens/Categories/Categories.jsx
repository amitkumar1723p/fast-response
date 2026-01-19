import React, { useMemo, useState, useCallback, useEffect } from 'react';
import { View, Text, FlatList } from 'react-native';

import { useGetCategoriesQuery } from '../../redux/api/categoryApi';
import { useGetServicesWithFiltersQuery } from '../../redux/api/serviceApi';

import CategoryHeader from './components/CategoryHeader';
import CategoryItem from './components/CategoryItem';
import ServiceCard from './components/ServiceCard';
import ServiceSkeleton from './components/ServiceSkeleton';
import { useSelector } from "react-redux";
import { useWindowDimensions } from "react-native";
import CheckStore from '../../components/CheckStore';
import { useRoute } from '@react-navigation/native';
import OfflineBanner from '../../components/Offline/OfflineBanner';
import OfflineEmptyState from '../../components/Offline/OfflineEmptyState';
import { useNetworkStatus } from '../../hooks/useNetworkStatus'
import { useNavigation } from '@react-navigation/native';
const CATEGORY_ITEM_HEIGHT = 64;

const CategoriesScreen = () => {
const navigation = useNavigation();
  
    const route = useRoute();
  const { category: navCategory, fromSearch } = route.params || {};
  const { category } = useSelector((state) => state.search);
  const [activeCategory, setActiveCategory] = useState(category || "all");


  // dimension api  -------start 

  const { width } = useWindowDimensions();

  const numColumns = useMemo(() => {
    if (width >= 900) return 4;   // large tablet
    if (width >= 700) return 3;   // small tablet
    return 2;                     // mobile
  }, [width]);



  // dimension api  ------- end
  /* ---------------- categories ---------------- */
  const { data: categoriesData = [] } = useGetCategoriesQuery();


  useEffect(() => {
    if (category) {
      setActiveCategory(category);
    }
  }, [category]);

  const allCategories = useMemo(
    () => [{ category: 'all' }, ...categoriesData],
    [categoriesData]
  );


  /* ---------------- services (RTK CACHE) ---------------- */
  const {
    data: servicesData = [],
    isLoading,
    isFetching, // 👈 background refetch
  } = useGetServicesWithFiltersQuery(
    activeCategory === 'all' ? {} : { category: activeCategory },
    {
      // 👇 keep old data while new loads
      //  refetchOnMountOrArgChange: true ,
      refetchOnMountOrArgChange: false,
    }
  );
  console.log(isLoading ,"isLoading")
    
 

  /* ---------------- Skeleton list ---------------- */
  const renderSkeletons = () => (
    <FlatList
      data={[1, 2, 3, 4, 5, 6]}
      keyExtractor={(i) => i.toString()}
      numColumns={2}
      columnWrapperStyle={{
        justifyContent: 'space-between',
        marginBottom: 14,
      }}
      renderItem={() => <ServiceSkeleton />}
      showsVerticalScrollIndicator={false}
    />
  );
const showSkeleton = isLoading && !servicesData?.services?.length;
const isDataFromCache = !!servicesData?.services && !isFetching && !isLoading;
const [skeletonLoading, setSkeletonLoading] = useState(false);
const onCategoryPress = useCallback((category) => {
  if (category === activeCategory) return;

  // decide skeleton type
  if (servicesData?.services) {
    // cache exists → short fake skeleton
    setSkeletonLoading('fake');
  } else {
    // no cache → real skeleton
    setSkeletonLoading('real');
  }

  setActiveCategory(category);
}, [activeCategory, servicesData]);

useEffect(() => {
  if (skeletonLoading) {
    let timer;

    if (skeletonLoading === 'fake') {
      // short fake skeleton
      timer = setTimeout(() => setSkeletonLoading(false), 300);
    } else if (skeletonLoading === 'real') {
      // real skeleton until API loads
      if (!isLoading && !isFetching) setSkeletonLoading(false);
    }

    return () => clearTimeout(timer);
  }
}, [skeletonLoading, isLoading, isFetching]);

useEffect(() => {
  if (fromSearch) {
    // user came from Search → fake skeleton if cache exists
    setSkeletonLoading('fake');
  } else {
    // normal load / first mount → real skeleton
    setSkeletonLoading('real');
  }
}, [fromSearch]);

// ----------Skeleton end   ------------
const isOnline = useNetworkStatus();
// cached data present?
const hasCachedData = !!servicesData?.services?.length;
    console.log( isOnline , "isOnline")
  return (
    <View className="flex-1 bg-gray-100">
{/* 🔥 OFFLINE BANNER */}
     
  <OfflineBanner visible={!isOnline && hasCachedData} />

      {/* 🔹 Header */}
      <CategoryHeader />

      <View className="flex-row flex-1 pt-4">
        {/* 🔹 LEFT CATEGORY LIST */}
        <View className="w-[26%] bg-gray-50 border-r border-gray-200">
          <FlatList
            data={allCategories}
            keyExtractor={(item, index) =>
              item.category ? item.category : `cat-${index}`
            }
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
            showsVerticalScrollIndicator={false}
          />
        </View>

        {/* 🔹 RIGHT SERVICES GRID */}
        <View className="w-[74%] px-3 ">
          {/* 🔥 Skeleton condition */}
            {/* ❌ Offline + no cache */}

      {!isOnline && !hasCachedData ? (
    <OfflineEmptyState />
  ) : skeletonLoading === 'real' || skeletonLoading === 'fake' ? (
    renderSkeletons()
  ) : (
            <FlatList
              data={servicesData?.services ||[]}
              key={numColumns} // 👈 VERY IMPORTANT (layout reset)
              numColumns={numColumns}
              keyExtractor={(item, index) =>
                item._id ? item._id.toString() : `service-${index}`
              }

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
          )}
        </View>
      </View>
       <CheckStore />
    </View>
  );
};

export default CategoriesScreen;
