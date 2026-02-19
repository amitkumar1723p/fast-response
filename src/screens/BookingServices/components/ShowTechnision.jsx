  import { View, Text, TouchableOpacity } from "react-native";
  import Ionicons from "react-native-vector-icons/Ionicons";
  import { useSelector } from "react-redux";

  export default function ShowTechnision({ onPress ,Technician }) {
    // const technician = useSelector(
    //   state => state?.selectedTechnician?.confrimBookingScreenData?.technician
    // );
      const technician =  Technician

  
    const isSelected = !!technician;
    

    return (
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onPress}
        className={`mx-4 mb-3 p-4 rounded-xl border
          ${isSelected ? "bg-green-50 border-green-300" : "bg-blue-50 border-blue-200"}
        `}
      >
        <View className="flex-row items-center justify-between">

          {/* LEFT */}
          <View className="flex-row items-center flex-1">
            <View
              className={`w-12 h-12 rounded-full items-center justify-center
                ${isSelected ? "bg-green-600" : "bg-blue-600"}
              `}
            >
              <Ionicons name="person-outline" size={22} color="#fff" />
            </View>

            <View className="ml-3 flex-1">
              {isSelected ? (
                <>
                  {/* ✅ FULL NAME */}
                  <Text className="font-heading text-sm text-gray-900">
                    {technician.firstName} {technician.lastName } 
                  </Text>

                  {/* ✅ CONTACT */}
                  {technician.phone && (
                    <Text className="text-xs text-gray-600 mt-1">
                      📞 {technician.phone}
                    </Text>
                  )}

                  <Text className="text-xs text-green-700 mt-1">
                    You selected this technician
                  </Text>
                </>
              ) : (
                <>
                  <Text className="font-heading text-sm text-gray-900">
                    Select a Technician
                  </Text>

                  <Text className="text-xs text-gray-500 mt-1">
                    Choose a professional for this job
                  </Text>
                </>
              )}
            </View>
          </View>

          {/* RIGHT CTA */}
          <View className="flex-row items-center">
            <Text
              className={`text-xs mr-1 font-medium
                ${isSelected ? "text-green-700" : "text-blue-600"}
              `}
            >
              {isSelected ? "Change" : "Select"}
            </Text>

            <Ionicons
              name="chevron-forward-circle"
              size={22}
              color={isSelected ? "#15803D" : "#2563EB"}
            />
          </View>
        </View>
      </TouchableOpacity>
    );
  }
