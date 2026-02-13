// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   Dimensions,
//   TouchableOpacity,
//   Image,
//   FlatList,
// } from 'react-native';



// import { useGetCategoriesQuery } from '../../../redux/api/categoryApi';
// import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
// import { navigate } from '../../../navigation/navigationService';

// import CategoryShimmer from "./CategoryShimmer";
// const { width } = Dimensions.get('window');

// const DEFAULT_COUNT = 2;

// /* ---------------- Service Card (UNCHANGED UI) ---------------- */
// const ServiceCard = ({ title, Image: ServiceImage, item }) => {



//   const scale = useSharedValue(1);

//   const animatedStyle = useAnimatedStyle(() => ({
//     transform: [{ scale: scale.value }],
//   }));

//   // 🔥 IMAGE FIX
//   const imageSource =
//     item?.cardIcon && item?.cardIcon.trim() !== ""
//       ? { uri: item.cardIcon }
//       : {
//         uri: "https://cdn-icons-png.flaticon.com/512/1048/1048949.png"
//       };
//   const handlePressIn = () => {
//     scale.value = withSpring(0.95);
//   };

//   const handlePressOut = () => {
//     scale.value = withSpring(1);
//   };

//   const optimizeCloudinary = (url) => {
//     if (!url) return null;

//     if (url.includes("res.cloudinary.com")) {
//       return url.replace(
//         "/upload/",
//         "/upload/e_background_removal,w_200,h_200,c_pad,f_png,q_auto/"
//       );
//     }

//     return url;
//   };
//   // 🔥 BOOK NOW
//   const handleBookNow = () => {
//       navigate('book-now', {
//                ServiceDetails: {
//                  _id: item._id,
//                  title: item.title,
//                  price: item.price,
//                  serviceType: item.serviceType,
//                  specialization: item.specialization,
//                  cardIcon: item.cardIcon
 
//                }
//              });



//   };
//   const CARD_WIDTH = 110;
//   return (
//     <Animated.View
//       style={[
//         {
//           width: CARD_WIDTH,

//           marginRight: 12,
           
        
//           overflow: "visible",
//           position: "relative"
//         },
//         animatedStyle
//       ]}
//     >

//       {/* CARD */}
//       <TouchableOpacity
//  onPress={handleBookNow}
//         activeOpacity={0.9}
//         onPressIn={handlePressIn}
//         onPressOut={handlePressOut}
//         style={{

//           flex: 1,
//           borderRadius: 20,
//           backgroundColor: "#F8F9FF",
//           borderWidth: 1,
//           borderColor: "#D9DEFF",
//           justifyContent: "flex-end",
//           alignItems: "center",
//           paddingHorizontal: 8,
//           paddingBottom: 8,
//           // 🔥 ADD THIS
//           overflow: "visible",
//           position: "relative",



//         }}
//       >

//         {/* 🔥 FLOATING BIG IMAGE */}
//         <Image
//           source={{ uri: optimizeCloudinary(item.cardIcon) }}
//           resizeMode="contain"
//           style={{
 


//             width: 100,
//             height: 100,
//             zIndex: 999,
//             elevation: 20
//           }}
          
//         />


//         {/* TITLE */}
//         <Text
//           numberOfLines={2}
//           style={{
//             fontSize: 12,
//             fontWeight: "600",
//             textAlign: "center",
//             color: "#1E1E1E",
//             marginTop: 0,
//             marginBottom: 8
//           }}
//         >
//           {title}
//         </Text>

//         {/* 🔥 BUTTON INSIDE BORDER BOTTOM */}
//         <TouchableOpacity
//           onPress={handleBookNow}
//           style={{
//             width: "90%",
//             borderRadius: 12,
//             backgroundColor: "#6C6FF5",
//             paddingVertical: 4,
//             alignItems: "center",
//             marginBottom: 5
//           }}
//         >
//           <Text
//             style={{
//               color: "#fff",
//               fontSize: 10,
//               fontWeight: "600"
//             }}
//           >
//             Book Now
//           </Text>
//         </TouchableOpacity>

//       </TouchableOpacity>

//     </Animated.View>
//   );

//   ;
// };





// /* ---------------- Category Row ---------------- */
// const CategoryRow = ({ category }) => {
//   return (
//     <View className="mb-8 px-[24px]">
  

//       {/* Horizontal services (virtualized) */}
//       <FlatList
//         data={category.services}
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         keyExtractor={(item) => item._id}
//         renderItem={({ item }) => (
//           <ServiceCard title={item.title} item={item} />
//         )}
//         windowSize={3}
//         initialNumToRender={3}
//         removeClippedSubviews={false}
//       />
//     </View>
//   );
// };

// /* ---------------- Main Component ---------------- */
// const CategoriesList = () => {
//   const [showAll, setShowAll] = useState(false);

//   const { data = [], isLoading } = useGetCategoriesQuery();

//   const visibleData = showAll ? data : data.slice(0, DEFAULT_COUNT);


// const flattenServices = (categories = []) => {
//   return categories.flatMap(cat => cat.services || []);
// };
// const generateMixedRows = (items) => {
//   const rows = [];
//   let i = 0;

//   while (i < items.length) {
//     // 1, 2, ya 3 items per row
//     const rowSize = Math.floor(Math.random() * 3) + 1;
//     rows.push(items.slice(i, i + rowSize));
//     i += rowSize;
//   }

//   return rows;
// };

// const MixedGrid = ({ data }) => {
//   const services = flattenServices(data);
//   const rows = generateMixedRows(services);

//   return (
//     <View style={{ paddingHorizontal: 24 }}>
//       {rows.map((row, rowIndex) => {
//         const cardWidth =
//           row.length === 1
//             ? '100%'
//             : row.length === 2
//             ? '48%'
//             : '31%';

//         return (
//           <View
//             key={rowIndex}
//             style={{
//               flexDirection: 'row',
//               justifyContent: 'space-between',
//               marginBottom: 16,
//             }}
//           >
//             {row.map(item => (
//               <View
//                 key={item._id}
//                 style={{ width: cardWidth }}
//               >
//                 <ServiceCard
//                   title={item.title}
//                   item={item}
//                 />
//               </View>
//             ))}
//           </View>
//         );
//       })}
//     </View>
//   );
// };



//   if (isLoading) {
//     return (
//       <FlatList
//         data={[1, 2]}
//         keyExtractor={(item) => item.toString()}
//         renderItem={() => <CategoryShimmer />}
//         showsVerticalScrollIndicator={false}
//       />
//     );
//   }

//   return (
//     <FlatList
//       data={visibleData}
//       keyExtractor={(item) => item._id}
//       showsVerticalScrollIndicator={false}
//       ListHeaderComponent={
//         <>
//           {/* Banner */}
//           <View className="m-4 rounded-2xl overflow-hidden m-[24px]">
//             <Image
//               source={{
//                 uri: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4',
//               }}
//               className="w-full h-36"
//             />
//             <View className="absolute top-3 left-3 bg-[#6C6FF5] px-4 py-1.5 rounded-full">
//               <Text className="text-white font-semibold">
//                 Top Categories
//               </Text>
//             </View>
//           </View>

//           {/* Header */}
//           <View className="flex-row justify-between items-center px-[24px] mb-4">
//             <Text className="text-lg font-bold">All Categories</Text>

//             <TouchableOpacity onPress={() => setShowAll(!showAll)}>
//               <Text className="text-blue-600 font-semibold">
//                 {showAll ? 'Show Less' : 'Show More'}
//               </Text>
//             </TouchableOpacity>
//           </View>
//         </>
//       }
//       renderItem={({ item }) => <CategoryRow category={item} />}
//       contentContainerStyle={{ paddingBottom: 24 }}
//       initialNumToRender={2}
//       windowSize={5}
//       removeClippedSubviews={false}
//     />
//   );
// };

// export default CategoriesList;

import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import { useGetCategoriesQuery } from "../../../redux/api/categoryApi";
import { navigate } from "../../../navigation/navigationService";
import CategoryShimmer from "./CategoryShimmer";

const { width } = Dimensions.get("window");

const PADDING = 24;
const GAP = 12;
const COLUMNS = 3;
const DEFAULT_ROWS = 3; // 👈 pehle itni rows dikhengi

/* ---------------- HELPERS ---------------- */

const flattenServices = (categories = []) =>
  categories.flatMap(cat => cat.services || []);

/* 🔥 CLOUDINARY OPTIMIZER */
const optimizeCloudinary = (url) => {
  if (!url) return null;

  if (url.includes("res.cloudinary.com")) {
    return url.replace(
      "/upload/",
      "/upload/e_background_removal,w_200,h_200,c_pad,f_png,q_auto/"
    );
  }

  return url;
};

/* ---------------- CARD ---------------- */

const ServiceCard = ({ item, width }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={() =>
        navigate("book-now", {
          ServiceDetails: item,
        })
      }
      style={{
        width,
        backgroundColor: "#F8F9FF",
        borderRadius: 18,
        borderWidth: 1,
        borderColor: "#D9DEFF",
        padding: 10,
        alignItems: "center",
      }}
    >
      <Image
        source={{
          uri:
            optimizeCloudinary(item?.cardIcon) ||
            "https://cdn-icons-png.flaticon.com/512/1048/1048949.png",
        }}
        resizeMode="contain"
        style={{ width: 70, height: 70 }}
      />

      <Text
        numberOfLines={2}
        style={{
          fontSize: 12,
          fontWeight: "600",
          textAlign: "center",
          marginVertical: 6,
        }}
      >
        {item.title}
      </Text>

      <View
        style={{
          backgroundColor: "#6C6FF5",
          paddingHorizontal: 10,
          paddingVertical: 4,
          borderRadius: 10,
        }}
      >
        <Text style={{ color: "#fff", fontSize: 10 }}>
          Book Now
        </Text>
      </View>
    </TouchableOpacity>
  );
};

/* ---------------- GRID ---------------- */

const MobileGrid = ({ categories, showAll }) => {
  const services = useMemo(
    () => flattenServices(categories),
    [categories]
  );

  const itemWidth =
    (width - PADDING * 2 - GAP * (COLUMNS - 1)) / COLUMNS;

  const rows = [];
  for (let i = 0; i < services.length; i += COLUMNS) {
    rows.push(services.slice(i, i + COLUMNS));
  }

  const visibleRows = showAll
    ? rows
    : rows.slice(0, DEFAULT_ROWS);

  return (
    <View style={{ paddingHorizontal: PADDING }}>
      {visibleRows.map((row, index) => (
        <View
          key={index}
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          {row.map(item => (
            <ServiceCard
              key={item._id}
              item={item}
              width={itemWidth}
            />
          ))}
        </View>
      ))}
    </View>
  );
};

/* ---------------- MAIN ---------------- */

const CategoriesList = () => {
  const { data = [], isLoading } = useGetCategoriesQuery();
  const [showAll, setShowAll] = useState(false);

  if (isLoading) return <CategoryShimmer />;

  return (
    <FlatList
      data={[{ key: "grid" }]}
      keyExtractor={item => item.key}
      renderItem={() => (
        <MobileGrid categories={data} showAll={showAll} />
      )}
      ListHeaderComponent={
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            margin: 24,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "700" }}>
            All Categories
          </Text>

          <TouchableOpacity
            onPress={() => setShowAll(!showAll)}
          >
            <Text
              style={{
                color: "#4F46E5",
                fontWeight: "600",
              }}
            >
              {showAll ? "View Less" : "View More"}
            </Text>
          </TouchableOpacity>
        </View>
      }
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 40 }}
    />
  );
};

export default CategoriesList;
