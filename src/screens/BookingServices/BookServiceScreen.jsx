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
import { useGetMatchTechniciansMutation } from "../../redux/api/Booking.js";
import ProfessionalSheetCard from "./components/bottomSheet/ProfessionalSheetCard.jsx";
import { selectTechnician } from "../../redux/slices/selectedTechnicianSlice.js";
import { useDispatch, useSelector } from "react-redux";
import { useFocusEffect } from "@react-navigation/native";
import { useMyBookingStatusQuery } from "../../redux/api/bookingApi.js";
export default function BookServiceScreen({ navigation, route }) {
  const [sheetVisible, setSheetVisible] = useState(false);
  const { handleMutation, Loading } = useHandleMutation();
  const [getMatchTechnicians] = useGetMatchTechniciansMutation();
  const { ServiceDetails = {} } = route.params || {};
  const dispatch = useDispatch();
  const sheetRef = useRef(null);


  // api call state 
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  const [technicians, setTechnicians] = useState([]);
  const [loadingTechs, setLoadingTechs] = useState(false);
  const [workId, setWorkId] = useState("")

  const userLocation = useSelector(state => state?.location?.userLocation);
  const latitude = userLocation?.latitude || null;
  const longitude = userLocation?.longitude || null;

  const [OpenSheet, setOpenSheet] = useState(false)



  const { data } = useMyBookingStatusQuery({
    status: ["approved", "dispatch"],
  });
  const works = data?.works ?? [];  // bad way to filter check user allready booked this services (fetch  work status in backend ki user book this services all ready ya not)
  console.log(works, "works")
  const openProfessionalsSheet = async () => {

    if (!latitude || !longitude) {
      setOpenSheet(false)
      Alert.alert(
        "Location required",
        "Please choose your location first to find nearby technicians.",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Choose Location",
            onPress: () => {

              // 👇 YAHAN APNA LOCATION BOTTOM SHEET / SCREEN OPEN KARO
              setOpenSheet(true)
              // OR
              // setLocationSheetVisible(true);
            },
          },
        ]
      );
      return; // ⛔ yahin stop
    }


    setSheetVisible(true);
    setLoadingTechs(true);

    const payload = {
      serviceType: ServiceDetails.serviceType,
      specialization: ServiceDetails.specialization,
      description: "",
      serviceCharge: ServiceDetails.price,
        lat: 28.6315,   // Connaught Place, New Delhi
        lng: 77.2167,   // Connaught Place, New Delhi

      //     lat: latitude,   // Connaught Place, New Delhi
      //  lng: longitude,
      // Connaught Place, New Delhi

      date: selectedDate,
    };


    // 👇 agar data already hai to dobara API mat call karo
    if (technicians.length <= 0) {
      const res = await handleMutation({
        apiFunc: getMatchTechnicians, // actually createWork API
        params: payload,
      });



      if (res?.matchingTechnicians) {
        setWorkId(res?.work?._id || "")
        setTechnicians(res.matchingTechnicians);
      }
    }


    setLoadingTechs(false);
  };



  const [TechnicianData, setTechnicianData] = useState(null)

  //   bookng Tab Logic 



  const [BookingTab, setBookingTab] = useState('schedule')




  useEffect(() => {

  }, [])


  const [bookingModalVisible, setBookingModalVisible] = useState(false);
  const [matchedBookings, setMatchedBookings] = useState([]);


  return (

    <>

      <StatusBar backgroundColor="#2563EB" barStyle="light-content" />
      {/* Top safe area */}
      <SafeAreaView edges={['top']} className="bg-[#2563EB]" />


      <SafeAreaView className="flex-1 bg-white" edges={['left', 'right', 'bottom']}>
        <BookingHeader title="Book Service" step="Step 1 of 2" onPress={() => {
          navigation.goBack()
        }} />
        <BookingTabs active={'schedule'} onPress={() => {
          if (TechnicianData) {

            const booking = {
              ServiceDetails,
              technician: TechnicianData,
              date: selectedDate,
              time: selectedTime,
              workId: workId
            }
            console.log(booking, "booking")
            navigate("confirm-booking", booking);
          }

        }} />

        <ScrollView className="px-4" showsVerticalScrollIndicator={false}>
          <ServiceCard ServiceDetails={ServiceDetails} />
          <DateSelector onChange={setSelectedDate} />
          <TimeSelector onChange={setSelectedTime} />

          <View className="mt-4">

            <ShowTechnision

              onPress={() => {
                console.log(ServiceDetails, "ServiceDetails")
                const today = new Date().toISOString().split("T")[0];
                const result = works.filter((item) => {
                  const createdDate = new Date(item.createdAt)
                    .toISOString()
                    .split("T")[0];

                  const updatedDate = item.updatedAt
                    ? new Date(item.updatedAt).toISOString().split("T")[0]
                    : "";

                  const isServiceMatch =
                    item?.serviceType === ServiceDetails.serviceType;

                  const isSpecializationMatch =
                    item?.specialization?.some((spec) =>
                      ServiceDetails.specialization.includes(spec)
                    );

                  const isToday =
                    createdDate === today || updatedDate === today;

                  return isServiceMatch && isSpecializationMatch && isToday;
                });
                console.log(result)
                console.log("")
                if (result?.length > 0) {
                  setMatchedBookings(result);
                  setBookingModalVisible(true);
                } else {
                  openProfessionalsSheet();
                }







              }}
              // onPress={openProfessionalsSheet} 

              loadingTechs={loadingTechs} Technician={TechnicianData || null} />


          </View>
        </ScrollView>

        <AddressBar OpenSheet={OpenSheet} />


        {/* Custom Bottom Sheet */}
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
                ServiceDetails,
                technician: tech,
                date: selectedDate,
                time: selectedTime,
                workId: workId
              }
              setTechnicianData(tech)




              sheetRef.current?.close(); // 👈 PROPER MANAGEMENT

              navigate("confirm-booking", booking);
            }}
          />

        </CustomBottomSheet>



      </SafeAreaView>

      {/* // Booking Exit  Popup start */}

      <Modal
        transparent
        visible={bookingModalVisible}
        animationType="fade"
        onRequestClose={() => setBookingModalVisible(false)}
      >
        <Pressable
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.5)",
            justifyContent: "center",
            alignItems: "center",
          }}
          onPress={() => setBookingModalVisible(false)}
        >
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
            <Text
              style={{
                fontSize: 18,
                fontWeight: "600",
                marginBottom: 10,
                textAlign: "center",
              }}
            >
              {matchedBookings.length === 1
                ? "Booking Already Exists"
                : "Multiple bookings detected for today."}
            </Text>

            <Text
              style={{
                fontSize: 14,
                color: "#555",
                textAlign: "center",
                marginBottom: 20,
              }}
            >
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
              <Text
                style={{
                  color: "#fff",
                  textAlign: "center",
                  fontWeight: "600",
                }}
              >
                Continue & Proceed
              </Text>
            </TouchableOpacity>

            {/* Secondary Action */}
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
                  navigation.navigate("booking-details", {
                    bookingId: matchedBookings[0]?.id,
                  });


                  navigate('booking-details', {
                    workId: matchedBookings[0]?.id, technicianId: matchedBookings[0]?.assignedTechnician?.technicianId, bookingData: matchedBookings[0]
                  })
                } else {
                  navigation.navigate("booking");
                }
              }}
            >
              <Text
                style={{
                  color: "#2563EB",
                  textAlign: "center",
                  fontWeight: "600",
                }}
              >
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
      {/* // Booking Exit  Popup end */}
    </>

  );
}
