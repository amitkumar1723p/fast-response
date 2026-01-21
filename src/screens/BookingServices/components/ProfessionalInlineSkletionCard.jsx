 


import { View, Text } from 'react-native'
import React from 'react'

const ProfessionalInlineSkletionCard = () => {
  return (
    <View className="flex-row mx-4 mb-3 p-3 rounded-xl bg-gray-100">
    <View className="w-12 h-12 bg-gray-200 rounded-full" />
    <View className="flex-1 ml-3 gap-2">
      <View className="h-3 w-1/2 bg-gray-200 rounded" />
      <View className="h-3 w-1/3 bg-gray-200 rounded" />
    </View>
  </View>
  )
}   

export default ProfessionalInlineSkletionCard