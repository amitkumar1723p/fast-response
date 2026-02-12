import React, { useState } from "react";
import { View, Text, TouchableOpacity, TextInput } from "react-native";
import { useCancleBookingMutation } from "../../../redux/api/Booking";
import useHandleMutation from "../../../hooks/useHandleMutation";
import { navigate } from "../../../navigation/navigationService";

const reasons = [
  "Wait time is too long",
  "Changed my mind",
  "Technician is not moving",
  "Booked by mistake",
  "Other",
];

export default function CancelReasonSheet({ workId, onClose }) {
  const [selected, setSelected] = useState(null);
  const [otherText, setOtherText] = useState("");

  const [cancelBooking] = useCancleBookingMutation();
  const { handleMutation, Loading } = useHandleMutation();

  const isOther = selected === "Other";

  const handleConfirm = async () => {
    const finalReason = isOther
      ? `Other: ${otherText.trim()}`
      : selected;
    console.log(workId, "workId")
    const res = await handleMutation({
      apiFunc: cancelBooking,
      params: {
        workId,
        cancelReason: finalReason,
      },

    });

    if (res?.success) {
      onClose?.();
      navigate('cancel-booking-success')

    }
  };

  return (
    <View className="px-4 pb-6">
      <Text className="text-xl font-heading text-center mb-2">
        Why are you cancelling?
      </Text>

      <Text className="text-gray-500 text-center mb-5">
        Please select a reason to help us improve.
      </Text>

      {reasons.map((item, index) => {
        const active = selected === item;

        return (
          <TouchableOpacity
            key={index}
            activeOpacity={0.7}
            onPress={() => setSelected(item)}
            className={`flex-row items-center justify-between border rounded-xl px-4 py-4 mb-3 ${active ? "border-red-500" : "border-gray-200"
              }`}
          >
            <Text className="text-gray-800">{item}</Text>

            <View
              className={`w-5 h-5 rounded-full border-2 items-center justify-center ${active ? "border-red-500" : "border-gray-300"
                }`}
            >
              {active && (
                <View className="w-2.5 h-2.5 bg-red-500 rounded-full" />
              )}
            </View>
          </TouchableOpacity>
        );
      })}

      {isOther && (
        <View className="mt-2 mb-3">
          <TextInput
            value={otherText}
            onChangeText={setOtherText}
            placeholder="Please describe your reason"
            placeholderTextColor="#9CA3AF"
            multiline
            className="border border-gray-200 rounded-xl px-4 py-3 text-gray-800"
            style={{ minHeight: 80, textAlignVertical: "top" }}
          />
        </View>
      )}

      <TouchableOpacity
        disabled={!selected || (isOther && !otherText.trim()) || Loading}
        onPress={handleConfirm}
        className={`mt-4 rounded-xl py-4 ${selected && (!isOther || otherText.trim())
            ? "bg-red-500"
            : "bg-red-300"
          }`}
      >
        <Text className="text-white text-center font-heading text-base">
          {Loading ? "Cancelling..." : "Confirm Cancellation"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={onClose}
        className="mt-3 rounded-xl py-4 bg-gray-100"
      >
        <Text className="text-gray-800 text-center font-heading text-base">
          Keep Booking
        </Text>
      </TouchableOpacity>
    </View>
  );
}
