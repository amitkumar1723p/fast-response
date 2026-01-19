// // components/BookingStatusStepper.js
// import React from 'react';
// import { View, Text } from 'react-native';
// import Ionicons from 'react-native-vector-icons/Ionicons';

// const steps = [
//   { label: 'OPEN', icon: 'checkmark' },
//   { label: 'DISPATCH', icon: 'car' },
//   { label: 'IN PROGRESS', icon: 'ellipsis-horizontal' },
//   { label: 'CONFIRM', icon: 'checkmark-done' },
// ];

// const BookingStatusStepper = () => {
//   return (
//     <View className="bg-white rounded-2xl p-4 border border-gray-200">
//       <View className="flex-row justify-between items-center">
//         {steps.map((step, index) => (
//           <View key={step.label} className="items-center flex-1">
//             <View className={`h-9 w-9 rounded-full items-center justify-center ${
//               index <= 1 ? 'bg-blue-600' : 'bg-gray-200'
//             }`}>
//               <Ionicons
//                 name={step.icon}
//                 size={16}
//                 color={index <= 1 ? '#fff' : '#9CA3AF'}
//               />
//             </View>

//             <Text className={`text-[10px] mt-2 ${
//               index <= 1 ? 'text-blue-600 font-heading' : 'text-gray-400'
//             }`}>
//               {step.label}
//             </Text>
//           </View>
//         ))}
//       </View>
//     </View>
//   );
// };

// export default BookingStatusStepper;

// components/BookingStatusStepper.js
import React from 'react';
import { View, Text } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const STEPS = [
  { key: 'OPEN', icon: 'checkmark' },
  { key: 'DISPATCH', icon: 'car' },
  { key: 'IN PROGRESS', icon: 'ellipsis-horizontal' },
  { key: 'CONFIRM', icon: 'checkmark-done' },
  
];

// 👇 backend se aayega later
const CURRENT_STEP_INDEX = 1; // 0=open, 1=dispatch

const BookingStatusStepper = () => {
  return (
    <View className="bg-white rounded-2xl px-4 py-5 border border-gray-200 ">
      <View className="flex-row items-center">
        {STEPS.map((step, index) => {
          const isCompleted = index < CURRENT_STEP_INDEX;
          const isActive = index === CURRENT_STEP_INDEX;

          return (
            <View key={step.key} className="flex-1 flex-row items-center">
              {/* 🔵 CIRCLE */}
              <View className="items-center">
                <View
                  className={[
                    'h-10 w-10 rounded-full items-center justify-center',
                    isCompleted && 'bg-green-100',
                    isActive && 'bg-blue-600',
                    !isCompleted && !isActive && 'bg-gray-200',
                  ].join(' ')}
                >
                  <Ionicons
                    name={
                      isCompleted
                        ? 'checkmark'
                        : step.icon
                    }
                    size={18}
                    color={
                      isCompleted
                        ? '#22C55E'
                        : isActive
                        ? '#FFFFFF'
                        : '#9CA3AF'
                    }
                  />
                </View>

                {/* 🔤 LABEL */}
                <Text
                  className={[
                    'text-[11px] mt-2 text-center',
                    isActive && 'text-blue-600 font-heading',
                    isCompleted && 'text-gray-500 font-heading',
                    !isCompleted && !isActive && 'text-gray-400',
                  ].join(' ')}
                >
                  {step.key}
                </Text>
              </View>

              {/* ➖ CONNECTOR LINE */}
              {index !== STEPS.length - 1 && (
                <View
                  className={[
                    'flex-1 h-[2px] mx-1',
                    index < CURRENT_STEP_INDEX
                      ? 'bg-green-400'
                      : 'bg-gray-200',
                  ].join(' ')}
                />
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
};

export default BookingStatusStepper;

