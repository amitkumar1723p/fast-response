import { View, Text, TouchableOpacity, Alert } from "react-native";
import { navigate } from "../../../../navigation/navigationService";
import { useApproveJobMutation } from "../../../../redux/api/technicaianApi";
import useHandleMutation from "../../../../hooks/useHandleMutation";

export default function OrderCard({ item }) {

  // const [approveJob, { isLoading }] = useApproveJobMutation();
  const [approveJob] = useApproveJobMutation();
  const { handleMutation, Loading } = useHandleMutation();



  const handleStartWork = async () => {

    if (Loading) return;

    const res = await handleMutation({
      apiFunc: approveJob,
      params: { workId: item?._id },


    });

    if (!res) return;

    navigate("technician-tracking", { orderId: item?._id });

  };

  return (
    <View className="bg-white mx-4 mt-4 p-4 rounded-2xl shadow-md">

      <View className="flex-row justify-between items-center">
        <Text className="font-heading text-[15px]">
          {item?.serviceType}
        </Text>

        <View className="bg-green-100 px-3 py-1 rounded-full">
          <Text className="text-green-600 text-[10px] font-heading">
            {item?.status}
          </Text>
        </View>
      </View>

      <Text className="text-gray-400 text-[11px] mt-2">
        Due Date
      </Text>

      <Text className="font-body text-[12px]">
        Today
      </Text>

      <Text className="text-gray-400 text-[11px] mt-2">
        Address
      </Text>

      <Text className="font-body text-[12px]">
        {item?.location}
      </Text>

      <View className="flex-row justify-between mt-4 items-center">
        <Text className="text-gray-400 text-[11px]">
          Assigned by {item?.client?.firstName} {item?.client?.lastName}
        </Text>

        <TouchableOpacity
          disabled={Loading}
          className={`px-4 py-2 rounded-lg ${ 
            item?.status === "open"
              ? Loading
                ? "bg-green-300"
                : "bg-green-600"
              : "bg-indigo-600"
            }`}
          onPress={() => {

            if (
               
              item?.status === "open"

            ) {
              handleStartWork();
            } else {
              console.log("orderId" ,item)
 
             
             navigate("technician-tracking", { orderId: item?._id ,  coordinates: item?.coordinates });
            }

          }}
        >
          <Text className="text-white text-[12px] font-heading">
            {
               

                  item?.status === "open"
                ? Loading
                  ? "Starting..."
                  : "Start Work →"
                : "Track Work →"}
          </Text>
        </TouchableOpacity>


      </View>

    </View>
  );
}
