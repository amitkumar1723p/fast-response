import React, { useRef, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSelector } from 'react-redux';
import CustomBottomSheet from './bottomSheet/CustomBottomSheet';
import ManualyFetch from '../../LocationScreen/Component/ManualyFetch'
const AddressBar = () => {

  const sheetRef = useRef(null);
  const [sheetVisible, setSheetVisible] = useState(false);
  const fetchCurrentLocation = useSelector(
    state => state.location.userLocation
  );



  return (

    <>


      <View className="flex-row items-center justify-between px-4 py-3 border-t border-gray-200 bg-white">
        <View className="flex-row items-start flex-1">
          <Ionicons
            name="location-outline"
            size={18}
            color="#2563EB"
            style={{ marginTop: 2 }}
          />

          <View className="ml-2 flex-1">
            <Text className="text-xs text-gray-500 font-body">
              Booking to
            </Text>
            <Text
              numberOfLines={2}
              className="text-sm font-body text-gray-800"
            >
              {fetchCurrentLocation?.address || "Location not selected"}
            </Text>
          </View>
        </View>

        <TouchableOpacity onPress={()=>{
          setSheetVisible(true)
        }}>
          <Text className="text-blue-600 text-sm font-heading">
            Change
          </Text>
        </TouchableOpacity>
      </View>

      <CustomBottomSheet
      sheetBg ="bg-[#F4F7FB]"
        ref={sheetRef}
        showHeader={false}
         heightPercent={0.75}
        visible={sheetVisible}
        onClose={() => setSheetVisible(false)}
      >
   


   {/* <CustomBottomSheet
  visible={open}
   
  showHeader={false}
  heightPercent={0.6}
>
  <LocationBottomSheetContent />
</CustomBottomSheet> */}

 <ManualyFetch   />
   
        {/* <ProfessionalSheetCard
          loadingTechs={loadingTechs}
          technicians={technicians}
          onConfirm={(tech) => {
            console.log(sheetRef, "sheetref")
            sheetRef.current?.close(); // 👈 PROPER MANAGEMENT

            navigate("confirm-booking", {
              ServiceDetails,
              technician: tech,
              date: selectedDate,
              time: selectedTime,
            });
          }}
        /> */}

      </CustomBottomSheet>

    </>

  );
};

export default AddressBar;
