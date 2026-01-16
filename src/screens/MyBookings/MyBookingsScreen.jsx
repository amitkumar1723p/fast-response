// // // import React, { useEffect, useState } from 'react';
// // // import { View, Text, FlatList, Dimensions } from 'react-native';
// // // import { useMyBookingQuery } from '../../redux/api/bookingApi';

// // // import BookingCard from './components/BookingCard';
// // // import BookingSkeleton from './components/BookingSkeleton';
// // // import EmptyBookings from './components/EmptyBookings';

// // // const MyBookingsScreen = () => {
// // //   const {
// // //     data,
// // //     isLoading,
// // //     isFetching, // 👈 cache refetch detect
// // //     isError,
// // //   } = useMyBookingQuery();

// // //   const [showSkeleton, setShowSkeleton] = useState(true);

// // //   const works = data?.works || [];

// // //   /* ---------------- Skeleton Logic ---------------- */
// // //   useEffect(() => {
// // //     // first API call
// // //     if (isLoading) {
// // //       setShowSkeleton(true);
// // //     }

// // //     // cache se data aaya → fake delay skeleton
// // //     if (!isLoading && isFetching) {
// // //       setShowSkeleton(true);
// // //       const timer = setTimeout(() => {
// // //         setShowSkeleton(false);
// // //       }, 600); // 👈 UX fake loading

// // //       return () => clearTimeout(timer);
// // //     }

// // //     if (!isLoading && !isFetching) {
// // //       setShowSkeleton(false);
// // //     }
// // //   }, [isLoading, isFetching]);

// // //   /* ---------------- Responsive Columns ---------------- */
// // //   const screenWidth = Dimensions.get('window').width;
// // //   const numColumns = screenWidth >= 900 ? 3 : screenWidth >= 600 ? 2 : 1;

// // //   /* ---------------- Error ---------------- */
// // //   if (isError) {
// // //     return (
// // //       <View className="flex-1 items-center justify-center">
// // //         <Text className="text-red-500 font-body">
// // //           Something went wrong
// // //         </Text>
// // //       </View>
// // //     );
// // //   }

// // //   /* ---------------- Skeleton ---------------- */
// // //   if (showSkeleton) {
// // //     return <BookingSkeleton columns={numColumns} />;
// // //   }

// // //   /* ---------------- Empty State ---------------- */
// // //   if (!works.length) {
// // //     return <EmptyBookings />;
// // //   }

// // //   /* ---------------- UI ---------------- */
// // //   return (
// // //     <View className="flex-1 bg-gray-50 px-4 pt-4">
// // //       <FlatList
// // //         data={works}
// // //         key={numColumns}
// // //         numColumns={numColumns}
// // //         showsVerticalScrollIndicator={false}
// // //         keyExtractor={(item) => item.id}
// // //         renderItem={({ item }) => (
// // //           <BookingCard item={item} />
// // //         )}
// // //         columnWrapperStyle={
// // //           numColumns > 1 && { justifyContent: 'space-between' }
// // //         }
// // //       />
// // //     </View>
// // //   );
// // // };

// // // export default MyBookingsScreen;


// // import React, { useEffect, useState } from 'react';
// // import { View, Text, Dimensions } from 'react-native';
// // import { FlashList } from '@shopify/flash-list';

// // import { useMyBookingQuery } from '../../redux/api/bookingApi';
// // import BookingCard from './components/BookingCard';
// // import BookingSkeleton from './components/BookingSkeleton';
// // import EmptyBookings from './components/EmptyBookings';

// // const MyBookingsScreen = () => {
// //   const { data, isLoading, isFetching, isError } = useMyBookingQuery();
// //   const works = data?.works || [];

// //   const [showSkeleton, setShowSkeleton] = useState(true);

// //     console.log(data ,"data" ,isLoading ,"isLoading"  , isFetching ,"isFetching") 
// //   /* ---------------- Skeleton Handling ---------------- */
// //   useEffect(() => {
// //     if (isLoading || isFetching) {
// //       setShowSkeleton(true);
// //       const timer = setTimeout(() => setShowSkeleton(false), 500);
// //       return () => clearTimeout(timer);
// //     }
// //   }, [isLoading, isFetching]);

// //   /* ---------------- Responsive Columns ---------------- */
// //   const width = Dimensions.get('window').width;
// //   const numColumns = width >= 900 ? 3 : width >= 600 ? 2 : 1;

// //   if (isError) {
// //     return (
// //       <View className="flex-1 items-center justify-center">
// //         <Text className="text-red-500">Something went wrong</Text>
// //       </View>
// //     );
// //   }
// //      co

// //   if (showSkeleton) {
// //     return <BookingSkeleton columns={numColumns} />;
// //   }

// //   if (!works.length) {
// //     return <EmptyBookings />;
// //   }

// //   return (
// //     <View className="flex-1 bg-gray-50 px-4 pt-4">
// //       <FlashList
// //         data={works}
// //         key={numColumns} // important for layout switch
// //         numColumns={numColumns}
// //         estimatedItemSize={210} // 🔑 VERY IMPORTANT
// //         renderItem={({ item }) => <BookingCard item={item} />}
// //         keyExtractor={(item) => item.id}
// //         showsVerticalScrollIndicator={false}
// //         contentContainerStyle={{ paddingBottom: 20 }}
// //       />
// //     </View>
// //   );
// // };

// // export default MyBookingsScreen;


// import React, { useEffect, useState } from 'react';
// import { View, Text, Dimensions, StatusBar } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { FlashList } from '@shopify/flash-list';

// import { useMyBookingQuery } from '../../redux/api/bookingApi';
// import BookingCard from './components/BookingCard';
// import BookingSkeleton from './components/BookingSkeleton';
// import EmptyBookings from './components/EmptyBookings';

// const MyBookingsScreen = () => {
//   // 🔹 Fetch bookings from RTK Query
//   const { data, isLoading, isFetching, isError } = useMyBookingQuery();
//   const works = data?.works || [];

//   // 🔹 Local state for skeleton visibility
//   const [showSkeleton, setShowSkeleton] = useState(true);

//   console.log(data, "data", isLoading, "isLoading", isFetching, "isFetching");

//   /* ---------------- Skeleton Handling ---------------- */
//   useEffect(() => {
//     // Show skeleton on initial load or cache refetch
//     if (isLoading || isFetching )  {
           
//       setShowSkeleton(true);

//       // Fake delay for smooth UX
//       const timer = setTimeout(() => setShowSkeleton(false), 500);
//       return () => clearTimeout(timer);
//     }
//     console.log(isLoading ,"isFetching")
//     // Hide skeleton if data loaded
//     if (!isLoading && !isFetching) {
//       setShowSkeleton(false);
//     }
//   }, [isLoading, isFetching]);

//   /* ---------------- Responsive Columns ---------------- */
//   const width = Dimensions.get('window').width;
//   const numColumns = width >= 900 ? 3 : width >= 600 ? 2 : 1;

//   /* ---------------- Error State ---------------- */
//   if (isError) {
//     return (
//       <SafeAreaView className="flex-1 bg-gray-100">
//         <StatusBar backgroundColor="red" barStyle="light-content" />
//         <View className="flex-1 items-center justify-center">
//           <Text className="text-red-500 font-body text-lg">
//             Something went wrong
//           </Text>
//         </View>
//       </SafeAreaView>
//     );
//   }

//   /* ---------------- Skeleton State ---------------- */
//   if (showSkeleton) {
//     return (
//       <SafeAreaView className="flex-1 bg-gray-100">
//         <StatusBar backgroundColor="red" barStyle="light-content" />
//         <BookingSkeleton columns={numColumns} />
//       </SafeAreaView>
//     );
//   }
//           console.log(showSkeleton ,"showSkeleton")
//   /* ---------------- Empty State ---------------- */
//       console.log(works ,"work")
//   if (!works.length) {
//     return (
//       <SafeAreaView className="flex-1 bg-gray-100">
//         <StatusBar backgroundColor="red" barStyle="light-content" />
//         <EmptyBookings />
//       </SafeAreaView>
//     );
//   }

//   /* ---------------- Main UI ---------------- */
//   return (
//     <>
//       {/* 🔵 Status Bar */}
//       <StatusBar backgroundColor="red" barStyle="light-content" />

//       {/* 🔵 Top safe area (for iOS status bar background) */}
//       <SafeAreaView edges={['top']} className="bg-[#2563EB]" />

//       {/* 🟢 Main content area */}
//       <SafeAreaView edges={['left', 'right', 'bottom']} className="flex-1 bg-gray-100 px-4 pt-4">
//         <FlashList
//           data={works}
//           key={numColumns} // Important to re-layout on column change
//           numColumns={numColumns}
//           estimatedItemSize={210} // 🔑 Very important for FlashList performance
//           renderItem={({ item }) => <BookingCard item={item} />}
//           keyExtractor={(item) => item.id}
//           showsVerticalScrollIndicator={false}
//           contentContainerStyle={{ paddingBottom: 20 }}
//         />
//       </SafeAreaView>
//     </>
//   );
// };

// export default MyBookingsScreen;


import React, { useEffect, useState } from 'react';
import { View, Text, Dimensions, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlashList } from '@shopify/flash-list';

import { useMyBookingQuery } from '../../redux/api/bookingApi';
import BookingCard from './components/BookingCard';
import BookingSkeleton from './components/BookingSkeleton';
import EmptyBookings from './components/EmptyBookings';

const MyBookingsScreen = () => {
  // 🔹 Fetch bookings from RTK Query
  const { data, isLoading, isFetching, isError } = useMyBookingQuery();
  const works = data?.works || [];

  // 🔹 Local state for skeleton visibility
  const [showSkeleton, setShowSkeleton] = useState(true);
  // 🔹 Track if initial load finished
  const [initialLoadDone, setInitialLoadDone] = useState(false);

  /* ---------------- Skeleton Handling ---------------- */
  useEffect(() => {
    // First API call → show skeleton until real data
    if (isLoading && !initialLoadDone) {
      setShowSkeleton(true);
    }

    // Cache refetch → show short fake skeleton
    if (!isLoading && isFetching) {
      setShowSkeleton(true);
      const timer = setTimeout(() => setShowSkeleton(false), 600); // fake delay
      return () => clearTimeout(timer);
    }

    // Data loaded → hide skeleton
    if (!isLoading && !isFetching) {
      setShowSkeleton(false);
      setInitialLoadDone(true); // mark first load complete
    }
  }, [isLoading, isFetching]);

  /* ---------------- Responsive Columns ---------------- */
  const width = Dimensions.get('window').width;
  const numColumns = width >= 900 ? 3 : width >= 600 ? 2 : 1;

  /* ---------------- Error State ---------------- */
  if (isError) {
    return (
      <SafeAreaView className="flex-1 bg-gray-100">
        <StatusBar backgroundColor="red" barStyle="light-content" />
        <View className="flex-1 items-center justify-center">
          <Text className="text-red-500 font-body text-lg">
            Something went wrong
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  /* ---------------- Skeleton State ---------------- */
  if (showSkeleton) {
    return (
      <SafeAreaView className="flex-1 bg-gray-100">
        <StatusBar backgroundColor="red" barStyle="light-content" />
        <BookingSkeleton columns={numColumns} />
      </SafeAreaView>
    );
  }

  /* ---------------- Empty State ---------------- */
  // Only show empty if initial load finished & data is empty
  if (initialLoadDone && works.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-gray-100">
        <StatusBar backgroundColor="red" barStyle="light-content" />
        <EmptyBookings />
      </SafeAreaView>
    );
  }

  /* ---------------- Main UI ---------------- */
  return (
    <>
      {/* 🔵 Status Bar */}
      <StatusBar backgroundColor="red" barStyle="light-content" />

      {/* 🔵 Top safe area (for iOS status bar background) */}
      <SafeAreaView edges={['top']} className="bg-[#2563EB]" />

      {/* 🟢 Main content area */}
      <SafeAreaView edges={['left', 'right', 'bottom']} className="flex-1 bg-gray-100 px-4 pt-4">
        <FlashList
          data={works}
          key={numColumns} // Important to re-layout on column change
          numColumns={numColumns}
          estimatedItemSize={210} // 🔑 Very important for FlashList performance
          renderItem={({ item }) => <BookingCard item={item} />}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </SafeAreaView>
    </>
  );
};

export default MyBookingsScreen;
