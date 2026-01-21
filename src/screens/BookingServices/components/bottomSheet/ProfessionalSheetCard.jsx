  import { View, Text, TouchableOpacity ,ScrollView } from "react-native";
  import Ionicons from "react-native-vector-icons/Ionicons";
  // components/ProfessionalList.js
  import React from "react";
  import ProfessionalInlineSkletionCard from "../ProfessionalInlineSkletionCard";





  export default function ProfessionalSheetCard({
    loadingTechs,
    technicians,
    onConfirm,
  }) {
    return (
    
  <> 
  {loadingTechs
          ? Array.from({ length: 5 }).map((_, i) => (
              <ProfessionalInlineSkletionCard key={i} />
            ))
          : technicians?.map((tech) => (
              <ProfessionalSheetCardChild
                key={tech._id}
                technician={tech}
                onConfirm={() => onConfirm(tech)}
              />
            ))}
  </>

        
    
    );
  }

  function ProfessionalSheetCardChild({ technician  ,onConfirm  
    
    }) {
    return (
      <View className="flex-row items-center mx-4 mb-3 p-3 rounded-xl bg-gray-50">
        <View className="w-12 h-12 bg-gray-300 rounded-full" />

        <View className="flex-1 ml-3">
          {/* NAME */}
          <Text className="font-heading">
            {technician?.firstName} {technician?.lastName}
          </Text>

          {/* RATING + JOBS */}
          <View className="flex-row items-center">
            <Ionicons name="star" size={14} color="#FACC15" />
            <Text className="text-xs ml-1">
              {technician?.ratings ?? 0} · {technician?.totalJobs ?? 0} jobs
            </Text>
          </View>

          {/* DISTANCE */}
          <Text className="text-xs text-gray-500">
            {technician?.distanceInKm ?? "--"} km away
          </Text>
        </View>

        <TouchableOpacity   onPress={onConfirm}  className="border border-blue-600 px-4 py-1 rounded-full">
          <Text className="text-blue-600 text-xs">Confirm</Text>
        </TouchableOpacity>
      </View>
    );
  }