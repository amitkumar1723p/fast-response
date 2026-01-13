// import React from "react";
// import { View, Text, TouchableOpacity } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import Icon from "react-native-vector-icons/Ionicons";
// import { scale, verticalScale } from "../../../utils/responsive";

// const Header = () => {
//   return (
//     <SafeAreaView
//       className="bg-blue-600 rounded-bl-[16px] rounded-br-[16px]"
//       style={{
//         paddingHorizontal: scale(16),
//         paddingBottom: verticalScale(30),
//       }}
//     >
//       <View
//         className="flex-row items-center justify-between"
//         style={{ marginTop: verticalScale(10) }}
//       >
      
//         <View className="flex-row flex-1 items-start">
//           <Icon
//             name="location-outline"
//             size={scale(22)}
//             color="white"
//           />

//           <View style={{ marginLeft: scale(8) }}>
//             <Text
//               style={{ fontSize: scale(14) }}
//               className="text-white font-semibold"
//               numberOfLines={1}
//             >
//               Plot no. 96
//             </Text>

//             <Text
//               style={{ fontSize: scale(12) }}
//               className="text-blue-100 mt-[2px]"
//               numberOfLines={1}
//             >
//               Najafgarh, New Delhi-43
//             </Text>
//           </View>
//         </View>

//         {/* 🔔 Actions */}
//         <View className="flex-row items-center">
//           <TouchableOpacity style={{ marginLeft: scale(14) }}>
//             <Icon
//               name="notifications-outline"
//               size={scale(22)}
//               color="white"
//             />
//           </TouchableOpacity>

//           <TouchableOpacity style={{ marginLeft: scale(14) }}>
//             <Icon
//               name="person-circle-outline"
//               size={scale(30)}
//               color="white"
//             />
//           </TouchableOpacity>
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// };

// export default Header;


import React from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import HeaderContent from "../../../components/Header/HeaderContent"
const Header = () => {
  return (
    <SafeAreaView
      style={{
        backgroundColor: "#2563EB", // blue-600
        paddingHorizontal: 16,
        paddingBottom: 30,
        borderBottomLeftRadius: 16,
        borderBottomRightRadius: 16,
      }}
    >
      <View style={{ marginTop: 10 }}>
        <HeaderContent />
      </View>
    </SafeAreaView>
  );
};

export default Header;
