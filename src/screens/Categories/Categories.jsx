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

  /* ======================================================
   * SERVICES QUERY (CURRENT CATEGORY ONLY)
   * ====================================================== */
  const {
    data: servicesData = {},
    isFetching,
  } = useGetServicesWithFiltersQuery(
    activeCategory === 'all' ? {} : { category: activeCategory },
    { refetchOnMountOrArgChange: false }
  );

  /* ======================================================
   * SAVE ONLINE DATA INTO OFFLINE CACHE (PER CATEGORY)
   * ====================================================== */
  useEffect(() => {
    if (!isFetching && servicesData?.services && activeCategory) {
      setOfflineCacheMap((prev) => ({
        ...prev,
        [activeCategory]: servicesData.services,
      }));
    }
  }, [isFetching, servicesData, activeCategory]);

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
  useEffect(() => {
    if (
      skeletonLoading &&
      !isFetching &&
      servicesData?.services
    ) {
      setVisibleServices(servicesData.services);
      setSkeletonLoading(false);
    }
  }, [skeletonLoading, isFetching, servicesData]);

  /* ======================================================
   * SEARCH ENTRY
   * ====================================================== */
  useEffect(() => {
    if (fromSearch) {
      setSkeletonLoading('fake');
    }
  }, [fromSearch]);

  /* ======================================================
   * EMPTY STATES
   * ====================================================== */
  const hasCachedData = Object.keys(offlineCacheMap).length > 0;

  const showNoData =
    !skeletonLoading &&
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
          ) : skeletonLoading ? (
            renderSkeletons()
          ) : (
            <FlatList
              data={visibleServices}
              key={numColumns}
              numColumns={numColumns}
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
