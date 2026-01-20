// // import { View, Text } from "react-native";

// // export default function TimeSelector() {
// //   return (
// //     <View className="mt-4">
// //       <Text className="font-heading mb-2">Select Time</Text>

// //       <View className="border border-blue-500 rounded-xl py-3 items-center">
// //         <Text className="font-heading text-lg">08 : 00 AM</Text>
// //       </View>
// //     </View>
// //   );
// // }


// import React, { useState } from "react";
// import { View, Text } from "react-native";
// import Picker from "react-native-wheel-pick";

// const hours = ["07", "08", "09"];
// const minutes = ["55", "00", "05"];
// const meridiem = ["AM", "PM"];

// export default function TimeSelector() {
//   const [hour, setHour] = useState("08");
//   const [minute, setMinute] = useState("00");
//   const [ampm, setAmPm] = useState("AM");

//   return (
//     <View className="mt-4">
//       <Text className="font-heading mb-2">Select Time</Text>

//       {/* Container */}
//       <View className="flex-row items-center justify-center border border-blue-500 rounded-xl py-3">

//         {/* Hour */}
//         <Picker
//           style={{ width: 60, height: 120 }}
//           selectedValue={hour}
//           pickerData={hours}
//           onValueChange={setHour}
//           textColor="#9CA3AF"
//           textSize={18}
//           selectedTextColor="#000"
//         />

//         <Text className="mx-2 text-lg font-heading">:</Text>

//         {/* Minute */}
//         <Picker
//           style={{ width: 60, height: 120 }}
//           selectedValue={minute}
//           pickerData={minutes}
//           onValueChange={setMinute}
//           textColor="#9CA3AF"
//           textSize={18}
//           selectedTextColor="#000"
//         />

//         {/* AM / PM */}
//         <Picker
//           style={{ width: 70, height: 120 }}
//           selectedValue={ampm}
//           pickerData={meridiem}
//           onValueChange={setAmPm}
//           textColor="#9CA3AF"
//           textSize={18}
//           selectedTextColor="#000"
//         />
//       </View>
//     </View>
//   );
// }

// import React, { useState } from "react";
// import { View, Text, Platform } from "react-native";
// import { Picker } from "@react-native-picker/picker";

// const hours = ["07", "08", "09"];
// const minutes = ["55", "00", "05"];
// const meridiem = ["AM", "PM"];

// export default function TimeSelector() {
//   const [hour, setHour] = useState("08");
//   const [minute, setMinute] = useState("00");
//   const [ampm, setAmPm] = useState("AM");

//   return (
//     <View className="mt-4">
//       <Text className="font-heading mb-2">Select Time</Text>

//       <View className="flex-row items-center justify-center border border-blue-500 rounded-xl overflow-hidden">

//         {/* Hour */}
//         <Picker
//           selectedValue={hour}
//           style={{ width: 80, height: 120 }}
//           onValueChange={setHour}
//         >
//           {hours.map(h => (
//             <Picker.Item key={h} label={h} value={h} />
//           ))}
//         </Picker>

//         <Text className="text-lg font-heading">:</Text>

//         {/* Minute */}
//         <Picker
//           selectedValue={minute}
//           style={{ width: 80, height: 120 }}
//           onValueChange={setMinute}
//         >
//           {minutes.map(m => (
//             <Picker.Item key={m} label={m} value={m} />
//           ))}
//         </Picker>
        

//         {/* AM / PM */}
//         <Picker
//           selectedValue={ampm}
//           style={{ width: 90, height: 120 }}
//           onValueChange={setAmPm}
//         >
//           {meridiem.map(p => (
//             <Picker.Item key={p} label={p} value={p} />
//           ))}
//         </Picker>

//       </View>
//     </View>
//   );
// }

// import React, { useState } from "react";
// import { View, Text } from "react-native";
// import { Picker } from "@react-native-picker/picker";

// const hours = ["07", "08", "09"];
// const minutes = ["55", "00", "05"];
// const meridiem = ["AM", "PM"];

// export default function TimeSelector() {
//   const [hour, setHour] = useState("08");
//   const [minute, setMinute] = useState("00");
//   const [ampm, setAmPm] = useState("AM");

//   return (
//     <View className="mt-4">
//       <Text className="font-heading mb-2">Select Time</Text>

//       {/* Wrapper */}
//       <View className="relative items-center justify-center border border-blue-500 rounded-xl h-[130px] overflow-hidden">

//         {/* 🔵 CENTER HIGHLIGHT (THIS IS THE MAGIC) */}
//         <View
//           pointerEvents="none"
//           className="absolute left-3 right-3 h-10 border border-blue-500 rounded-lg bg-blue-50"
//           style={{ top: 45 }}
//         />

//         {/* Pickers */}
//         <View className="flex-row items-center justify-center">
//           {/* Hour */}
//           <Picker
//             selectedValue={hour}
//             style={{ width: 80, height: 130 }}
//             onValueChange={setHour}
//           >
//             {hours.map(h => (
//               <Picker.Item key={h} label={h} value={h} />
//             ))}
//           </Picker>

//           <Text className="text-lg font-heading">:</Text>

//           {/* Minute */}
//           <Picker
//             selectedValue={minute}
//             style={{ width: 80, height: 130 }}
//             onValueChange={setMinute}
//           >
//             {minutes.map(m => (
//               <Picker.Item key={m} label={m} value={m} />
//             ))}
//           </Picker>

//           {/* AM / PM */}
//           <Picker
//             selectedValue={ampm}
//             style={{ width: 90, height: 130 }}
//             onValueChange={setAmPm}
//           >
//             {meridiem.map(p => (
//               <Picker.Item key={p} label={p} value={p} />
//             ))}
//           </Picker>
//         </View>
//       </View>
//     </View>
//   );
// }


// import React, { useState } from "react";
// import { View, Text } from "react-native";
// import WheelPicker from "./WheelPicker";

// const hours = ["07", "08", "09"];
// const minutes = ["55", "00", "05"];
// const meridiem = ["AM", "PM"];

// export default function TimeSelector() {
//   const [hour, setHour] = useState("08");
//   const [minute, setMinute] = useState("00");
//   const [ampm, setAmPm] = useState("AM");

//   return (
//     <View style={{ marginTop: 20 }}>
//       <Text style={{ fontWeight: "600", marginBottom: 8 }}>
//         Select Time
//       </Text>

//       <View
//         style={{
//           height: 130,
//           borderWidth: 1,
//           borderColor: "#3b82f6",
//           borderRadius: 12,
//           justifyContent: "center",
//           alignItems: "center",
//         }}
//       >
//         {/* 🔵 CENTER HIGHLIGHT */}
//         <View
//           pointerEvents="none"
//           style={{
//             position: "absolute",
//             left: 12,
//             right: 12,
//             height: 40,
//             borderRadius: 8,
//             borderWidth: 1,
//             borderColor: "#3b82f6",
//             backgroundColor: "#eff6ff",
//           }}
//         />

//         <View style={{ flexDirection: "row", alignItems: "center" }}>
//           <WheelPicker data={hours} value={hour} onChange={setHour} />
//           <Text style={{ fontSize: 18, marginHorizontal: 4 }}>:</Text>
//           <WheelPicker data={minutes} value={minute} onChange={setMinute} />
//           <WheelPicker
//             data={meridiem}
//             value={ampm}
//             onChange={setAmPm}
//             width={80}
//           />
//         </View>
//       </View>

//       <Text style={{ marginTop: 10 }}>
//         Selected: {hour}:{minute} {ampm}
//       </Text>
//     </View>
//   );
// }


import React, { useState } from "react";
import { View, Text } from "react-native";
import WheelPicker from "./WheelPicker";

const hours = Array.from({ length: 12 }, (_, i) =>
  String(i + 1).padStart(2, "0")
);
const minutes = Array.from({ length: 60 }, (_, i) =>
  String(i).padStart(2, "0")
);
const meridiem = ["AM", "PM"];

export default function TimeSelector() {
  const [hour, setHour] = useState("08");
  const [minute, setMinute] = useState("00");
  const [ampm, setAmPm] = useState("AM");

  return (
    <View style={{ marginTop: 20 }}>
      <Text style={{ fontWeight: "600", marginBottom: 8 }}>
        Select Time
      </Text>

      <View
        style={{
          height: 130,
          borderWidth: 1,
          borderColor: "#3b82f6",
          borderRadius: 12,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* 🔵 CENTER HIGHLIGHT */}
        <View
          pointerEvents="none"
          style={{
            position: "absolute",
            left: 12,
            right: 12,
            height: 40,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: "#3b82f6",
            backgroundColor: "#eff6ff",
          }}
        />

        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <WheelPicker data={hours} value={hour} onChange={setHour} />
          <Text style={{ fontSize: 18, marginHorizontal: 6 }}>:</Text>
          <WheelPicker data={minutes} value={minute} onChange={setMinute} />
          <WheelPicker
            data={meridiem}
            value={ampm}
            onChange={setAmPm}
            width={80}
          />
        </View>
      </View>

      {/* ✅ FINAL OUTPUT */}
      <Text style={{ marginTop: 10 }}>
        Selected Time: {hour}:{minute} {ampm}
      </Text>
    </View>
  );
}
