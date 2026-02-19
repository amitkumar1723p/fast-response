import React, { useEffect, useRef, useState } from "react";
import { View, ScrollView, StatusBar, Alert, TouchableOpacity, Pressable, Modal, Text } from "react-native";
import BookingHeader from "./components/BookingHeader";
import BookingTabs from "./components/BookingTabs";
import ServiceCard from "./components/ServiceCard";
import DateSelector from "./components/DateSelector";
import TimeSelector from "./components/TimeSelector";
import ProfessionalInlineCard from "./components/ProfessionalInlineCard";
import AddressBar from "./components/AddressBar.jsx";
import PrimaryButton from "./components/PrimaryButton.jsx";
import CustomBottomSheet from "./components/bottomSheet/CustomBottomSheet.jsx";
import { SafeAreaView } from "react-native-safe-area-context";
import ShowTechnision from './components/ShowTechnision.jsx'
import { goBack, navigate } from "../../navigation/navigationService.js";
import useHandleMutation from "../../hooks/useHandleMutation.js";
import { useGetMatchTechniciansMutation, useRescheduleBookingMutation } from "../../redux/api/Booking.js";
import ProfessionalSheetCard from "./components/bottomSheet/ProfessionalSheetCard.jsx";
import { selectTechnician } from "../../redux/slices/selectedTechnicianSlice.js";
import { useDispatch, useSelector } from "react-redux";
import { useFocusEffect } from "@react-navigation/native";
import { useMyBookingStatusQuery } from "../../redux/api/bookingApi.js";
import CompleteProfileInline from './CompleteProfileInline.jsx'

import { getUser, onAuthChanged } from "../../utils/authStorage";
export default function BookServiceScreen({ navigation, route }) {

  // ===============================
  // 🔹 Bottom sheet & API handling
  // ===============================
  const [sheetVisible, setSheetVisible] = useState(false);
  const { handleMutation, Loading } = useHandleMutation();
  const [getMatchTechnicians] = useGetMatchTechniciansMutation();
  const [rescheduleBooking] = useRescheduleBookingMutation();

  const sheetRef = useRef(null);
  const profileSheetRef = useRef(null);
  // ===============================
  // 🔹 Route params (Service Details)
  // ===============================
  const { ServiceDetails = {}, ResuduleBookingData = null } = route.params || {};

  // ===============================
  // 🔹 Date & Time selection state
  // ===============================
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  // ===============================
  // 🔹 Technician & Work states
  // ===============================
  const [technicians, setTechnicians] = useState([]);
  const [loadingTechs, setLoadingTechs] = useState(false);
  const [workId, setWorkId] = useState("");
  const [TechnicianData, setTechnicianData] = useState(null);

  // ===============================
  // 🔹 Location from Redux
  // ===============================
  const userLocation = useSelector(state => state?.location?.userLocation);
  const latitude = userLocation?.latitude || null;
  const longitude = userLocation?.longitude || null;

  const [OpenSheet, setOpenSheet] = useState(false);

  // ===============================
  // 🔹 Fetch existing bookings (approved/dispatch)
  // ===============================
  const { data } = useMyBookingStatusQuery({
    status: ["approved", "dispatch"],
  });

  const works = data?.works ?? [];
  console.log(selectedDate, "selectedDate")
  // ====================================================
  // 🔹 Open Professionals Bottom Sheet + Fetch Technicians
  // ====================================================



  const ChooseLocation = async () => {
    // 🚨 Location validation

    setOpenSheet(false);
    Alert.alert(
      "Location required",
      "Please choose your location first to find nearby technicians.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Choose Location",
          onPress: () => {
            setOpenSheet(true);
          },
        },
      ]
    );
    return;

  }
  const openProfessionalsSheet = async () => {



    // 🔽 Open bottom sheet
    setSheetVisible(true);
    setLoadingTechs(true);


    // 🚀 Call API only if technicians not already loaded
    if (technicians?.length <= 0) {
      let res;
      if (ResuduleBookingData) {
        const payload = {
          workId: ResuduleBookingData?.workId,
          lat: 28.6315,
          lng: 77.2167,
          date: selectedDate,

        };

        res = await handleMutation({

          apiFunc: rescheduleBooking,
          params: payload,
        });
      }


      else {
        // 📦 API Payload
        const payload = {
          serviceType: ServiceDetails?.serviceType,
          specialization: ServiceDetails.specialization,
          description: "",
          serviceCharge: ServiceDetails.price,
          lat: 28.6315,
          lng: 77.2167,
          //     lat: latitude,   // Connaught Place, New Delhi
          //  lng: longitude,
          date: selectedDate,
        };

        res = await handleMutation({
          apiFunc: getMatchTechnicians,
          params: payload,
        });
      }




      if (res?.matchingTechnicians) {
        setWorkId(res?.work?._id || "");
        setTechnicians(res.matchingTechnicians);
      }
    }

    setLoadingTechs(false);
  };

  // ===============================
  // 🔹 Booking Modal State
  // ===============================
  const [bookingModalVisible, setBookingModalVisible] = useState(false);
  const [matchedBookings, setMatchedBookings] = useState([]);

  // ===================== Complete Profile  start  =========
  const [profileSheetVisible, setProfileSheetVisible] = useState(false);


  // ===================== Complete Profile  End  =========

  return (
    <>
      {/* 🔹 Status Bar */}
      <StatusBar backgroundColor="#2563EB" barStyle="light-content" />

      {/* 🔹 Top Safe Area */}
      <SafeAreaView edges={['top']} className="bg-[#2563EB]" />

      <SafeAreaView className="flex-1 bg-white" edges={['left', 'right', 'bottom']}>

        {/* 🔹 Header */}
        <BookingHeader
          title="Book Service"
          step="Step 1 of 2"
          onPress={() => navigation.goBack()}
        />

        {/* 🔹 Tabs (Navigate to confirm if technician selected) */}
        <BookingTabs
          active={'schedule'}
          onPress={() => {
            if (TechnicianData) {
              const booking = {
                serviceType: ServiceDetails?.serviceType || ResuduleBookingData?.previousBookingserviceType,
                serviceCharge: ServiceDetails.price || ResuduleBookingData?.previousBookingPrice,
                technician: TechnicianData,
                date: selectedDate,
                time: selectedTime,
                workId: workId
              };

              navigate("confirm-booking", booking);
            }
          }}
        />

        {/* 🔹 Main Scroll Content */}
        <ScrollView className="px-4" showsVerticalScrollIndicator={false}>
          {/* Service Info */}
          {Object.keys(ServiceDetails)?.length > 0 && (
            <ServiceCard ServiceDetails={ServiceDetails} />
          )}



          {/* Date & Time Selection */}
          <DateSelector onChange={setSelectedDate} initialDate={ResuduleBookingData?.previousBookingDate} />
          <TimeSelector onChange={setSelectedTime} />

          {/* 🔹 Show Technician Section */}
          <View className="mt-4">
            <ShowTechnision
              onPress={() => {

                // 📅 Get today's date
                const today = new Date().toISOString().split("T")[0];

                // 🔎 Check if user already booked same service today
                const result = works.filter((item) => {


                  const createdDate = new Date(item.createdAt)
                    .toISOString()
                    .split("T")[0];

                  const updatedDate = item.updatedAt
                    ? new Date(item.updatedAt).toISOString().split("T")[0]
                    : "";

                  const isServiceMatch =
                    item?.serviceType === ServiceDetails?.serviceType;

                  const isSpecializationMatch =
                    item?.specialization?.some((spec) =>
                      ServiceDetails?.specialization?.includes(spec)
                    );

                  const isToday =
                    createdDate === today || updatedDate === today;

                  return isServiceMatch && isSpecializationMatch && isToday;
                });
                console.log(result, "professnal sheet")

                // 🚨 If booking exists → show modal
                if (result?.length > 0) {
                  setMatchedBookings(result);
                  setBookingModalVisible(true);
                } else {


                  const user = getUser();
                  if (user?.isProfileCompleted == false) {
                    setProfileSheetVisible(true);
                    return;
                  }
                  else if (!latitude || !longitude) {
                    ChooseLocation()
                  }

                  else {
                    // ✅ PROFILE OK → OPEN TECH SHEET
                    openProfessionalsSheet();
                  }


                }
              }}
              loadingTechs={loadingTechs}
              Technician={TechnicianData || null}
            />
          </View>

        </ScrollView>
        {console.log(ResuduleBookingData, 'ResuduleBookingData')}
        {/* 🔹 Address Section */}
        <AddressBar OpenSheet={OpenSheet} openProfessionalsSheet={openProfessionalsSheet} />

        {/* 🔹 Bottom Sheet for Technician Selection */}
        <CustomBottomSheet
          sheetheading={'Best professional for your slot'}
          ref={sheetRef}
          visible={sheetVisible}
          onClose={() => setSheetVisible(false)}
        >
          <ProfessionalSheetCard
            loadingTechs={loadingTechs}
            technicians={technicians}
            onConfirm={(tech) => {

              const booking = {
                serviceType: ServiceDetails?.serviceType || ResuduleBookingData?.previousBookingserviceType,
                serviceCharge: ServiceDetails.price || ResuduleBookingData?.previousBookingPrice,
                technician: tech,
                date: selectedDate,
                time: selectedTime,
                workId: workId
              };

              setTechnicianData(tech);
              sheetRef.current?.close();

              navigate("confirm-booking", booking);
            }}
          />
        </CustomBottomSheet>
        {/* Enter Email to User  before Complete booking */}
        <CustomBottomSheet
          ref={profileSheetRef}
          visible={profileSheetVisible}
          heightPercent={0.5}
          onClose={() => setProfileSheetVisible(false)}
          sheetheading={"Complete your profile"}
        >
          <CompleteProfileInline
            onSuccess={() => {
              if (!latitude || !longitude) {
                ChooseLocation()
              } else {
                openProfessionalsSheet()
              }


              setProfileSheetVisible(false);

            }}
          />
        </CustomBottomSheet>

      </SafeAreaView>

      {/* =========================================
          🔹 Booking Already Exists Modal
          ========================================= */}
      <Modal
        transparent
        visible={bookingModalVisible}
        animationType="fade"
        onRequestClose={() => setBookingModalVisible(false)}
      >
        {/* Background Overlay */}
        <Pressable
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.5)",
            justifyContent: "center",
            alignItems: "center",
          }}
          onPress={() => setBookingModalVisible(false)}
        >
          {/* Modal Content */}
          <Pressable
            style={{
              width: "95%",
              backgroundColor: "#fff",
              borderRadius: 16,
              padding: 20,
              elevation: 5,
            }}
            onPress={(e) => e.stopPropagation()}
          >
            {/* Title */}
            <Text style={{
              fontSize: 18,
              fontWeight: "600",
              marginBottom: 10,
              textAlign: "center",
            }}>
              {matchedBookings.length === 1
                ? "Booking Already Exists"
                : "Multiple bookings detected for today."}
            </Text>

            {/* Description */}
            <Text style={{
              fontSize: 14,
              color: "#555",
              textAlign: "center",
              marginBottom: 20,
            }}>
              {matchedBookings.length === 1
                ? `You have already booked this service today.\n\nBooking ID: ${matchedBookings[0]?.token}`
                : `You already have ${matchedBookings.length} bookings for this service today.\n\nPlease review them before continuing.`}
            </Text>

            {/* Continue Button */}
            <TouchableOpacity
              style={{
                backgroundColor: "#2563EB",
                paddingVertical: 12,
                borderRadius: 8,
                marginBottom: 10,
              }}
              onPress={() => {
                setBookingModalVisible(false);
                openProfessionalsSheet();
              }}
            >
              <Text style={{
                color: "#fff",
                textAlign: "center",
                fontWeight: "600",
              }}>
                Continue & Proceed
              </Text>
            </TouchableOpacity>

            {/* Check Status / My Bookings */}
            <TouchableOpacity
              style={{
                borderWidth: 1,
                borderColor: "#2563EB",
                paddingVertical: 12,
                borderRadius: 8,
                marginBottom: 10,
              }}
              onPress={() => {
                setBookingModalVisible(false);

                if (matchedBookings.length === 1) {
                  navigate('booking-details', {
                    workId: matchedBookings[0]?.id,
                    technicianId: matchedBookings[0]?.assignedTechnician?.technicianId,
                    bookingData: matchedBookings[0]
                  });
                } else {
                  navigation.navigate("booking");
                }
              }}
            >
              <Text style={{
                color: "#2563EB",
                textAlign: "center",
                fontWeight: "600",
              }}>
                {matchedBookings.length === 1
                  ? "Check Status"
                  : "Go to My Bookings"}
              </Text>
            </TouchableOpacity>

            {/* Cancel */}
            <TouchableOpacity
              onPress={() => setBookingModalVisible(false)}
            >
              <Text style={{ textAlign: "center", color: "gray" }}>
                Cancel
              </Text>
            </TouchableOpacity>

          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

