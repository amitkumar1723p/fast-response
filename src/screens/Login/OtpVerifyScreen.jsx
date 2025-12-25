// // import { View, Text } from 'react-native'
// // import React from 'react'

// // const OtpVerifyScreen = () => {
// //     return (
// //         <View>
// //             <Text>OtpVerifyScreen kjsdfij</Text>
// //         </View>
// //     )
// // }

// // export default OtpVerifyScreen







// import {
//     View,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     Image,
//     Dimensions,
// } from "react-native";
// import React, { useRef, useState } from "react";

// const { width } = Dimensions.get("window");

// const OtpVerifyScreen = () => {
//     const [otp, setOtp] = useState(["", "", "", "", "", ""]);
//     const inputs = useRef([]);

//     const handleChange = (text, index) => {
//         if (text.length > 1) return;

//         const newOtp = [...otp];
//         newOtp[index] = text;
//         setOtp(newOtp);

//         if (text && index < 5) {
//             inputs.current[index + 1].focus();
//         }
//     };

//     return (
//         <View className="flex-1 bg-white px-6 pt-10">
//             {/* Title */}
//             <Text className="text-2xl font-heading text-black mb-2">
//                 Enter the OTP sent
//             </Text>

//             <Text className="text-base text-gray-600 mb-6">
//                 to 989898XXXX
//             </Text>

//             {/* OTP Boxes */}
//             <View className="flex-row justify-between mb-4">
//                 {otp.map((value, index) => (
//                     <TextInput
//                         key={index}
//                         ref={(ref) => (inputs.current[index] = ref)}
//                         value={value}
//                         onChangeText={(text) => handleChange(text, index)}
//                         keyboardType="number-pad"
//                         maxLength={1}
//                         className="w-12 h-12 border border-gray-400 rounded-lg text-center text-lg text-black"
//                     />
//                 ))}
//             </View>

//             {/* Terms */}
//             <Text className="text-xs text-gray-500 mb-6">
//                 By clicking, I accept the{" "}
//                 <Text className="text-blue-600 font-medium">
//                     terms of service
//                 </Text>{" "}
//                 and{" "}
//                 <Text className="text-blue-600 font-medium">
//                     privacy policy
//                 </Text>
//             </Text>

//             {/* Illustration */}
//             <View className="items-center mb-10">
//                 <Image
//                     source={require("../Login/assets/otp-illustration.png")}


//                     resizeMode="contain"
//                     style={{ width: width * 0.8, height: width * 0.8 }}
//                 />
//             </View>

//             {/* Verify Button */}
//             <TouchableOpacity className="border border-blue-600 rounded-full py-4 items-center">
//                 <Text className="text-blue-600 text-base font-semibold">
//                     Verify
//                 </Text>
//             </TouchableOpacity>
//         </View>
//     );
// };

// export default OtpVerifyScreen;


import React, { useRef, useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Image,
    Dimensions,
    StatusBar,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import OutlineButton from "../../components/OutlineButton";
import { navigate } from "../../navigation/navigationService";

const { width } = Dimensions.get("window");

const OtpVerifyScreen = () => {
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const inputs = useRef([]);

    const handleChange = (text, index) => {
        if (!/^\d?$/.test(text)) return;

        const newOtp = [...otp];
        newOtp[index] = text;
        setOtp(newOtp);

        if (text && index < 5) {
            inputs.current[index + 1]?.focus();
        }
    };

    return (
        <KeyboardAvoidingView
            className="flex-1 bg-white"
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS === "ios" ? 40 : 0}
        >
            <StatusBar
                translucent
                backgroundColor="transparent"
                barStyle="dark-content"
            />

            <SafeAreaView className="flex-1 px-6 pt-4">
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1 }}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    {/* Title */}
                    <Text className="text-[24px] leading-[32px] text-black font-heading mb-2">
                        Enter the OTP sent
                    </Text>

                    <Text className="text-[14px] text-gray-500 font-body mb-6">
                        to 989898XXXX
                    </Text>

                    {/* OTP Boxes */}
                    <View className="flex-row justify-between mb-4">
                        {otp.map((value, index) => (
                            <TextInput
                                key={index}
                                ref={(ref) => (inputs.current[index] = ref)}
                                value={value}
                                onChangeText={(text) => handleChange(text, index)}
                                keyboardType="number-pad"
                                returnKeyType="done"
                                maxLength={1}
                                className="w-12 h-12 border border-gray-400 rounded-lg text-center text-[18px] text-black font-heading"
                            />
                        ))}
                    </View>

                    {/* Terms */}
                    <Text className="text-[12px] text-gray-500 font-interRegular mb-6">
                        By clicking, I accept the{" "}
                        <Text className="text-black font-body">terms of service</Text> and{" "}
                        <Text className="text-black font-body">privacy policy</Text>
                    </Text>

                    {/* Illustration */}
                    <View className="items-center flex-1 justify-center mb-4">
                        <Image
                            source={require("../Login/assets/otp-illustration.png")}
                            resizeMode="contain"
                            style={{
                                width: width * 0.7,
                                height: width * 0.7,
                            }}
                        />
                    </View>
                </ScrollView>


                {/* Verify Button – fixed bottom like Login */}
                {/* <TouchableOpacity className="border border-blue-600 rounded-full py-4 items-center mb-4">
                    <Text className="text-blue-600 text-[16px] font-heading">
                        Verify
                    </Text>
                </TouchableOpacity> */}


                <OutlineButton
                    title="Verify"
                // onPress={handleVerify}
                />
            </SafeAreaView>
        </KeyboardAvoidingView>
    );
};

export default OtpVerifyScreen;
