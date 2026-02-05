 

import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, Dimensions, StatusBar, StyleSheet, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlashList } from '@shopify/flash-list';

import { useMyBookingQuery } from '../../redux/api/bookingApi';
import BookingCard from './components/BookingCard';
import BookingSkeleton from './components/BookingSkeleton';
import EmptyBookings from './components/EmptyBookings';
import MyBookingsHeader from './components/MyBookingsHeader';
import { goBack } from '../../navigation/navigationService';
import { useSelector } from 'react-redux';
import useDateTimeFormatter from '../../hooks/useDateTimeFormatter';

const MyBookingsScreen = () => {
  const { data, isLoading, isFetching, isError } = useMyBookingQuery();
  const works = data?.works ?? [];


  /** 🔹 Track first API load */
  const [initialLoadDone, setInitialLoadDone] = useState(false);

  /** 🔹 Fake skeleton for cache refetch */
  const [showFakeSkeleton, setShowFakeSkeleton] = useState(true); // 👈 IMPORTANT

const apiCache = useSelector(state => state.api.queries);
        
 

  /* ---------------- Skeleton Handling ---------------- */
  useEffect(() => {
    const hasCache = works.length > 0;
        
    // ✅ FIRST SCREEN PAINT (cache bhi ho tab bhi)
    if (!initialLoadDone) {
      // cache se data aaya → fake skeleton minimum time
      if (hasCache) {
        setShowFakeSkeleton(true);
        const t = setTimeout(() => {
          setShowFakeSkeleton(false);
          setInitialLoadDone(true);
        }, 350); // 👈 minimum visible fake skeleton
        return () => clearTimeout(t);
      }

      // cold start → real skeleton
      if (isLoading) {
        return;
      }
    }

    // ✅ Cache data + background refetch → FAKE skeleton
    if (!isLoading && isFetching && initialLoadDone) {
      setShowFakeSkeleton(true);
      const t = setTimeout(() => setShowFakeSkeleton(false), 600);
      return () => clearTimeout(t);
    }

    // ✅ Data fully loaded
    if (!isLoading && !isFetching) {
      setInitialLoadDone(true);
      setShowFakeSkeleton(false);
    }
  }, [isLoading, isFetching, works.length]);

  /* ---------------- Responsive Columns ---------------- */
  const width = Dimensions.get('window').width;
  const numColumns = useMemo(() => {
    if (width >= 900) return 3;
    if (width >= 600) return 2;
    return 1;
  }, [width]);

  const onClose = () => {
    goBack();
  };
  const [listReady, setListReady] = useState(false);
  const listOpacity = useState(new Animated.Value(0))[0];

  useEffect(() => {
    if (!showFakeSkeleton && initialLoadDone && listReady) {
      listOpacity.setValue(0);
      Animated.timing(listOpacity, {
        toValue: 1,
        duration: 300, // thoda slow = premium feel
        useNativeDriver: true,
      }).start();
    }
  }, [showFakeSkeleton, initialLoadDone, listReady]);

  /* ---------------- Error ---------------- */
  if (isError) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-gray-100">
        <Text className="text-red-500 text-lg font-heading">
          Something went wrong
        </Text>
      </SafeAreaView>
    );
  }

  /* ---------------- REAL Skeleton ---------------- */
  if (isLoading && !initialLoadDone) {
    return (
      <SafeAreaView className="flex-1 bg-gray-100">
        <BookingSkeleton columns={numColumns} />
      </SafeAreaView>
    );
  }

  /* ---------------- Empty State ---------------- */
  if (initialLoadDone && works.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-gray-100">
        <EmptyBookings />
      </SafeAreaView>
    );
  }

  /* ---------------- Main UI ---------------- */
  return (
    <>
      <StatusBar backgroundColor="#2563EB" barStyle="light-content" />

      {/* Top safe area */}
      <SafeAreaView edges={['top']} className="bg-[#2563EB]" />

      <SafeAreaView
        edges={['left', 'right', 'bottom']}
        className="flex-1 bg-white px-4 pt-4"
      >
        {/* 🔹 Fake Skeleton overlay */}
        {showFakeSkeleton && (
          <View
            style={[
              StyleSheet.absoluteFill,
              { zIndex: 10 },
            ]}
            pointerEvents="none"
          >
            <BookingSkeleton columns={numColumns} />
          </View>
        )}

        <MyBookingsHeader onClose={onClose} />
        <Animated.View
          style={{ flex: 1, opacity: listOpacity }}
          onLayout={() => setListReady(true)}
        >



          <FlashList
            data={works || []}
            key={numColumns}
            numColumns={numColumns}
            estimatedItemSize={210}
            renderItem={({ item }) => <BookingCard item={item} numColumns={numColumns} />}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: 20,

            }}
          />
        </Animated.View>
      </SafeAreaView>
    </>
  );
};

export default MyBookingsScreen;
