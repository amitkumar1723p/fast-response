import React, { useEffect, useState, useRef, useCallback } from "react";
import {
    View,
    Text,

    ScrollView,
    TouchableOpacity,
    Image,
    Dimensions,
    Button,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import Feather from "react-native-vector-icons/Feather";
import Octicons from "react-native-vector-icons/Octicons";
import { StatusBar } from "react-native";
import { removeAuth } from "../../utils/authStorage";
// import CommonBottomSheet from '../../components/BottomSheet/CustomBottomSheet';
// import EditProfileSheet from './EditProfileBottomSheet';
import { getUser, onAuthChanged } from "../../utils/authStorage";
import { navigate } from "../../navigation/navigationService";
import CustomBottomSheet from "../BookingServices/components/bottomSheet/CustomBottomSheet";
import EditProfileBottomSheet from './EditProfileBottomSheet'
// agar expo use nahi kar rahe ho to react-native-vector-icons use kar lena


const { width } = Dimensions.get("window");



const ProfileScreen = () => {
    const editSheetRef = useRef(null);
    const bottomSheetRef = useRef(null);
    const sheetRef = useRef(null);
    const [open, setOpen] = React.useState(false);

    const [user, setUser] = useState(null);

    useEffect(() => {
        setUser(getUser()); // ✅ sirf mount pe

        const cb = () => {
            setUser(getUser()); // ✅ sirf jab auth change ho
        };

        onAuthChanged(cb);
    }, []);
    console.log(user, "user")


    // Open Bootom Sheet 
    const [sheetVisible, setSheetVisible] = useState(false);

    return (

        <>
            <StatusBar backgroundColor="#2563EB" barStyle="light-content" />



            {/* 🔵 TOP SAFE AREA (Status bar background for iOS) */}
            <SafeAreaView edges={["top"]} className="bg-[#2563EB]" />
            {/* 🟢 MAIN SCREEN */}
            <SafeAreaView edges={["left", "right", "bottom"]} className="flex-1 bg-gray-100">
                {/* 
        ScrollView use kiya:
        - Small phones
        - Tablet split screen
        - iPad multitasking
      */}
                <ScrollView
                    contentContainerStyle={{
                        alignItems: "center",
                        paddingBottom: 40,
                    }}
                >
                    {/* 
          Main container
          max-w-xl => Tablet pe center aligned card jaisa lage
        */}
                    <View className="w-full max-w-xl px-4 pt-4">
                        {/* ================= Profile Card ================= */}
                        <View className="bg-white rounded-2xl p-4 flex-row items-center justify-between shadow-sm">
                            {/* Left side: Avatar + info */}
                            <View className="flex-row items-center space-x-3">
                                {/* Avatar */}
                                <View className="w-14 h-14 rounded-full bg-blue-600 items-center justify-center mr-4">
                                    <Text className="text-white font-heading text-lg">
                                        {`${user?.firstName?.trim()?.[0] ?? ''}${user?.lastName?.trim()?.[0] ?? ''}`.toUpperCase()}
                                    </Text>

                                </View>

                                {/* User Info */}
                                <View>
                                    <View style={{ maxWidth: '70%' }} >
                                        <Text
                                            className="font-heading text-base text-gray-900"
                                            numberOfLines={1}
                                            ellipsizeMode="tail"
                                        >
                                            {user?.firstName} {user?.lastName}
                                        </Text>
                                    </View>


                                    <View style={{ maxWidth: '70%' }} >


                                        <Text
                                            numberOfLines={1}
                                            ellipsizeMode="tail"

                                            className="font-body text-sm text-gray-500">
                                            {user?.email}
                                        </Text>

                                    </View>


                                    <View style={{ maxWidth: '100%' }} >
                                        <Text className="font-body text-sm text-gray-500" numberOfLines={1}
                                            ellipsizeMode="tail">
                                            {user?.phone}
                                        </Text>
                                    </View>

                                </View>
                            </View>
                            {

                                user?.isProfileCompleted != false && <> {/* Edit Button */}
                                    <TouchableOpacity
                                        // onPress={() => editSheetRef.current?.open(user)}
                                        onPress={() => { setSheetVisible(true) }}
                                    >
                                        <Text className="text-blue-600 font-heading text-[14px]">
                                            Edit
                                        </Text>
                                    </TouchableOpacity></>
                            }


                        </View>

                        {/* ================= Quick Actions ================= */}
                        <View className="flex-row mt-4">
                            {/* My Bookings */}
                            <TouchableOpacity
                                onPress={() => {
                                    navigate('booking')
                                }}
                                activeOpacity={0.8}
                                className="flex-1 bg-white rounded-2xl py-5 px-4 mr-3"
                                style={{
                                    elevation: 4,
                                    shadowColor: "#000",
                                    shadowOffset: { width: 0, height: 2 },
                                    shadowOpacity: 0.15,
                                    shadowRadius: 6,
                                }}
                            >
                                <View className="flex-row items-center justify-center">
                                    <Feather name="calendar" size={22} color="#2563EB" />
                                    <Text className="ml-2 font-body text-sm text-black">
                                        My Bookings
                                    </Text>
                                </View>
                            </TouchableOpacity>

                            {/* Need Help */}
                            <TouchableOpacity
                                activeOpacity={0.8}
                                className="flex-1 bg-white rounded-2xl py-5 px-4 ml-3"
                                style={{
                                    elevation: 4,
                                    shadowColor: "#000",
                                    shadowOffset: { width: 0, height: 2 },
                                    shadowOpacity: 0.15,
                                    shadowRadius: 6,
                                }}
                            >
                                <View className="flex-row items-center justify-center">
                                    <Octicons name="question" size={22} color="#2563EB" />
                                    <Text className="ml-2 font-body text-sm text-gray-800">
                                        Need Help
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        </View>



                        {/* ================= Options List ================= */}
                        <View className="bg-white rounded-2xl mt-4 shadow-sm">
                            <ProfileItem
                                icon="gift-outline"
                                label="Refer & Earn"
                            />
                            <ProfileItem
                                icon="document-text-outline"
                                label="Terms & Conditions"
                            />
                            <ProfileItem
                                icon="shield-checkmark-outline"
                                label="Privacy Policy"
                            />
                            <ProfileItem
                                icon="information-circle-outline"
                                label="About Us"
                                onPress={() => {
                                    navigate('about-screen')
                                }}
                            />
                            <ProfileItem
                                icon="notifications-outline"
                                label="Notifications"
                                showArrow
                            />
                        </View>

                        {/* ================= Logout ================= */}
                        <TouchableOpacity className="bg-white rounded-2xl mt-4 p-4 flex-row items-center shadow-sm" onPress={

                            async () => {

                                await removeAuth();

                            }}>
                            <Ionicons name="log-out-outline" size={20} color="red" />
                            <Text className="ml-3 text-red-600 font-heading text-sm">
                                Logout
                            </Text>
                        </TouchableOpacity>
                    </View>


                </ScrollView>



            </SafeAreaView>




            {/* //==================== edit profile ======================= */}










            <CustomBottomSheet
                ref={sheetRef}
                visible={sheetVisible}
                onClose={() => setSheetVisible(false)}
            >
                <EditProfileBottomSheet
                    user={user}
                    onSave={() => {
                        setSheetVisible(false)
                    }} />

                {/* <ProfessionalSheetCard
            loadingTechs={loadingTechs}
            technicians={technicians}

            onConfirm={(tech) => {
              sheetRef.current?.close(); // 👈 PROPER MANAGEMENT

              navigate("confirm-booking", {
                ServiceDetails,
                technician: tech,
                date: selectedDate,
                time: selectedTime,
                workId: workId
              });
            }}
          /> */}

            </CustomBottomSheet>




        </>

    );
};

/* =====================================================
   Reusable Row Item Component
   ===================================================== */
const ProfileItem = ({ icon, label, showArrow, onPress }) => {
    return (
        <TouchableOpacity onPress={onPress} className="flex-row items-center justify-between px-4 py-4 border-b border-gray-100">
            <View className="flex-row items-center">
                <Ionicons name={icon} size={20} color="#374151" />
                <Text className="ml-3 font-body text-gray-800 text-sm">
                    {label}
                </Text>
            </View>

            {/* Right Arrow (optional) */}
            {showArrow && (
                <Feather name="chevron-right" size={18} color="#9ca3af" />
            )}
        </TouchableOpacity>
    );
};

export default ProfileScreen;
