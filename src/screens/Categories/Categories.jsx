import React, { useMemo, useState, useCallback, useEffect } from 'react';
import { View, Text, FlatList } from 'react-native';
import { useSelector } from 'react-redux';
import { useWindowDimensions } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';

import { useGetCategoriesQuery } from '../../redux/api/categoryApi';
import { useGetServicesWithFiltersQuery } from '../../redux/api/serviceApi';

import CategoryHeader from './components/CategoryHeader';
import CategoryItem from './components/CategoryItem';
import ServiceCard from './components/ServiceCard';
import ServiceSkeleton from './components/ServiceSkeleton';

import CheckStore from '../../components/CheckStore';
import OfflineBanner from '../../components/Offline/OfflineBanner';
import OfflineEmptyState from '../../components/Offline/OfflineEmptyState';
import { useNetworkStatus } from '../../hooks/useNetworkStatus';

const CATEGORY_ITEM_HEIGHT = 64;

const CategoriesScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { fromSearch } = route.params || {};
  const { category } = useSelector((state) => state.search);

  // 🔍 Redux search state (search screen se aata hai)
const searchState = useSelector((state) => state.search);
 console.log(searchState  ,"searchState")
  console.log(route ,"route.params")
   console.log(fromSearch ,"fromSearch")
  /* ======================================================
   * ACTIVE CATEGORY (LEFT LIST HIGHLIGHT)
   * ====================================================== */
  const [activeCategory, setActiveCategory] = useState(category || 'all');

  /* ======================================================
   * UI BUFFER (RIGHT SIDE FLATLIST DATA)
   * ====================================================== */
  const [visibleServices, setVisibleServices] = useState([]);

  /* ======================================================
   * OFFLINE CACHE (CATEGORY → SERVICES[])
   * ====================================================== */
  const [offlineCacheMap, setOfflineCacheMap] = useState({});

  /* ======================================================
   * LOADING STATE
   * false | 'fake' | 'real'
   * ====================================================== */
  const [skeletonLoading, setSkeletonLoading] = useState(false);

  /* ======================================================
   * NETWORK STATUS
   * ====================================================== */
  const isOnline = useNetworkStatus();

  /* ======================================================
   * RESPONSIVE GRID
   * ====================================================== */
  const { width } = useWindowDimensions();
  const numColumns = useMemo(() => {
    if (width >= 900) return 4;
    if (width >= 700) return 3;
    return 2;
  }, [width]);




  /* ======================================================
   * CATEGORIES
   * ====================================================== */
  const { data: categoriesData = [] } = useGetCategoriesQuery();
  const allCategories = useMemo(
    () => [{ category: 'all' }, ...categoriesData],
    [categoriesData]
  );

/**
 * 🔑 Decide API query params
 * - Search se aaye ho → search params use honge
 * - Normal category click → activeCategory use hoga
 */
const queryParams = useMemo(() => {
  // 🔍 Search flow
  if (fromSearch && searchState?.category) {
    return {
      category: searchState.category,
      ...(searchState.specialization && {
        specialization: searchState.specialization,
      }),
    };
  }

  // 🧭 Normal category flow
  if (activeCategory === 'all') return {};
  return { category: activeCategory };
}, [fromSearch, searchState, activeCategory]);



  /* ======================================================
   * SERVICES QUERY (CURRENT CATEGORY ONLY)
   * ====================================================== */
const {
  data: servicesData = {},
  isFetching,
} = useGetServicesWithFiltersQuery(queryParams, {
  refetchOnMountOrArgChange: false,
});

/**
 * 🔄 Search se aaye ho to
 * left category + query dono sync honge
 */
useEffect(() => {
  // 🔍 Search flow
  if (fromSearch && searchState?.category) {
    setActiveCategory(searchState.category);
    setSkeletonLoading('fake');
    return;
  }

  // 🧭 Normal / Explore More flow
  setActiveCategory('all');
}, [fromSearch, searchState?.category]);

  /* ======================================================
   * SAVE ONLINE DATA INTO OFFLINE CACHE (PER CATEGORY)
   * ====================================================== */
// useEffect(() => {
//   if (!isFetching && servicesData?.services) {
//     const cacheKey =
//       fromSearch && searchState?.category
//         ? searchState.category
//         : queryParams?.category || activeCategory;

//     setOfflineCacheMap((prev) => ({
//       ...prev,
//       [cacheKey]: servicesData.services,
//     }));
//   }
// }, [isFetching, servicesData, fromSearch, searchState, activeCategory, queryParams]);
useEffect(() => {
  if (!isFetching && servicesData?.services) {

    // 🔑 SAFE cache key (all overwrite bug fix)
    const cacheKey =
      fromSearch && searchState?.category
        ? searchState.category
        : activeCategory === 'all'
          ? '__ALL__'
          : activeCategory;

    setOfflineCacheMap((prev) => ({
      ...prev,
      [cacheKey]: servicesData.services,
    }));
  }
}, [isFetching, servicesData, fromSearch, searchState, activeCategory]);



  /* ======================================================
   * CATEGORY PRESS HANDLER
   * ====================================================== */
  const onCategoryPress = useCallback(
    (category) => {
      /* ---------- OFFLINE MODE ---------- */
      if (!isOnline) {
        // 🔒 Button hi disable hota hai agar cache nahi
        // isliye yahan sirf cached data hi aayega
        const cached =
          category === 'all'
            ? Object.values(offlineCacheMap).flat()
            : offlineCacheMap[category] || [];

        setActiveCategory(category);
        setVisibleServices(cached);
        setSkeletonLoading(false);
        return;
      }

      /* ---------- ONLINE MODE ---------- */
      if (category === activeCategory) return;

      setVisibleServices([]);

      if (visibleServices.length > 0) {
        setSkeletonLoading('fake'); // cache UX
      } else {
        setSkeletonLoading('real'); // network UX
      }

      setActiveCategory(category);
    },
    [activeCategory, isOnline, visibleServices, offlineCacheMap]
  );

  /* ======================================================
   * DATA → UI SYNC (ONLINE FETCH COMPLETE)
   * ====================================================== */
  // useEffect(() => {
  //   if (
  //     skeletonLoading &&
  //     !isFetching &&
  //     servicesData?.services
  //   ) {
  //     setVisibleServices(servicesData.services);
  //     setSkeletonLoading(false);
  //   }
  // }, [skeletonLoading, isFetching, servicesData]);

 useEffect(() => {
  if (!isFetching && servicesData?.services  ) {
    setVisibleServices(servicesData.services);
    
    setSkeletonLoading(false);
  }
   // 🔹 Case 2: fetch chal raha hai
  if (isFetching) {
    setSkeletonLoading(true);
  }
   
}, [isFetching, servicesData]);

   const isDataReady =
  !skeletonLoading &&
  !isFetching &&
  Array.isArray(visibleServices);

  /* ======================================================
   * EMPTY STATES
   * ====================================================== */
  const hasCachedData = Object.keys(offlineCacheMap).length > 0;

  // const showNoData =
  //   !skeletonLoading &&
  //   visibleServices.length === 0;
  const showNoData =
  !isFetching &&
  !skeletonLoading &&
  Array.isArray(visibleServices) &&
  visibleServices.length === 0;

  /* ======================================================
   * SKELETON LIST
   * ====================================================== */
  const renderSkeletons = () => (
    <FlatList
      data={[1, 2, 3, 4, 5, 6]}
      keyExtractor={(i) => i.toString()}
      numColumns={2}
      columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: 14 }}
      renderItem={() => <ServiceSkeleton />}
      showsVerticalScrollIndicator={false}
    />
  );

   
 
  /* ======================================================
   * RENDER
   * ====================================================== */
  return (
    <View className="flex-1 bg-gray-100">
      {/* OFFLINE INFO */}
      <OfflineBanner visible={!isOnline && hasCachedData} />

      <CategoryHeader />

      <View className="flex-row flex-1 pt-4">
        {/* LEFT CATEGORY LIST */}
        <View className="w-[26%] bg-gray-50 border-r border-gray-200">
          <FlatList
            data={allCategories}
            keyExtractor={(item, i) => item.category || `cat-${i}`}
            renderItem={({ item }) => {
              const isOffline = !isOnline;

              // 🔒 disable category if offline & no cache
              const hasCache =
                item.category === 'all'
                  ? Object.keys(offlineCacheMap).length > 0
                  : !!offlineCacheMap[item.category]?.length;

              const disabled = isOffline && !hasCache;

              return (
                <CategoryItem
                  item={item}
                  activeCategory={activeCategory}
                  onPress={onCategoryPress}
                  disabled={disabled}
                />
              );
            }}
            getItemLayout={(_, index) => ({
              length: CATEGORY_ITEM_HEIGHT,
              offset: CATEGORY_ITEM_HEIGHT * index,
              index,
            })}
          />
        </View>

        {/* RIGHT SERVICES GRID */}
        <View className="w-[74%] px-3">
          {!isOnline && !hasCachedData ? (
            <OfflineEmptyState />
          ) : skeletonLoading || isFetching ? (
            renderSkeletons()
          ) : (
            <FlatList
              data={visibleServices}
              key={numColumns}
              numColumns={numColumns}
                columnWrapperStyle={{
    justifyContent: 'space-between',
    marginBottom: 14, // 🔥 SAME AS SKELETON
  }}
              renderItem={({ item }) => <ServiceCard item={item} />}
              ListEmptyComponent={
                showNoData ? (
                  <Text className="text-center mt-20 text-gray-500">
                    No services found
                  </Text>
                ) : null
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
