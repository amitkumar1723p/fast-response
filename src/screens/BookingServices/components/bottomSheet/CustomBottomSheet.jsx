import {
  View,
  Text,
  Modal,
  Animated,
  PanResponder,
  ScrollView,
  TouchableWithoutFeedback,
  Dimensions,
  BackHandler,
  Alert,
} from "react-native";
import { useRef, useEffect } from "react";
import ProfessionalSheetCard from "./ProfessionalSheetCard";
import ProfessionalInlineSkletionCard from '../ProfessionalInlineSkletionCard'
import { navigate } from "../../../../navigation/navigationService";
import { useRoute } from "@react-navigation/native";
const SCREEN_HEIGHT = Dimensions.get("window").height;
const SHEET_HEIGHT = SCREEN_HEIGHT * 0.7;

 

export default function CustomBottomSheet({ children , visible, onClose, loadingTechs, technicians, selectedTime, selectedDate }) {
  const route = useRoute()
  const { ServiceDetails = {} } = route.params || {};
  const translateY = useRef(new Animated.Value(SHEET_HEIGHT)).current;


  // 🔥 OPEN
  useEffect(() => {
    if (visible) {
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  // 🔥 CLOSE WITH ANIMATION
  const closeSheet = () => {
    Animated.timing(translateY, {
      toValue: SHEET_HEIGHT,
      duration: 250,
      useNativeDriver: true,
    }).start(() => {
      onClose();
    });
  };


  // 🔥 PAN GESTURE
  const panResponder = useRef(
    PanResponder.create({
      // 🔥 ONLY HEADER SHOULD RESPOND
      onStartShouldSetPanResponder: () => true,

      onMoveShouldSetPanResponder: (_, g) => {
        return g.dy > 10; // 👈 only downward swipe
      },

      onPanResponderMove: (_, g) => {
        if (g.dy > 0) {
          translateY.setValue(g.dy);
        }
      },

      onPanResponderRelease: (_, g) => {
        if (g.dy > 60) {
          closeSheet()
          // 🔥 JUST LOG — DO NOT CLOSE
          console.log("⬇️ Header down swipe detected", g.dy);

        } else {
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;



  if (!visible) return null;



  return (
    <Modal
      transparent
      visible={visible}
      animationType="none"
      onRequestClose={closeSheet} // 👈 THIS IS THE KEY
    >
      <View className="flex-1 justify-end">

        {/* BACKGROUND TAP CLOSE */}
        <TouchableWithoutFeedback onPress={closeSheet}>
          <View className="absolute inset-0 bg-black/40" />
        </TouchableWithoutFeedback>

        <Animated.View

          style={{
            transform: [{ translateY }],
            height: SHEET_HEIGHT,
          }}
          className="bg-white rounded-t-3xl"
        >


          <View  {...panResponder.panHandlers}>
            <View className="items-center py-2"   >
              <View className="w-12 h-1 bg-gray-300 rounded-full" />
            </View>

            <Text className="font-heading px-4 mb-2">
              Best professional for your slot
            </Text>
          </View>

           {/* CONTENT */}
          {children}
          {/* HANDLE */}
          {/* // iss ko alag  componet mai karna hai infuture  --start */}

          {/* <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ paddingBottom: 20 }}
          >
            {loadingTechs ? (
              Array.from({ length: 5 }).map((_, i) => (
                <ProfessionalInlineSkletionCard key={i} />
              ))
            ) : (
              technicians?.map((tech) => (
                <ProfessionalSheetCard
                  key={tech._id}
                  technician={tech}
                  onConfirm={() => {


                    closeSheet()

                    console.log({
                      ServiceDetails,
                      technician: tech,
                      date: selectedDate,
                      time: selectedTime,
                    }, "confirm-booking")
                    navigate('confirm-booking', {
                      ServiceDetails,
                      technician: tech,
                      date: selectedDate,
                      time: selectedTime,
                    });
                  }}
                />
              ))
            )}
          </ScrollView> */}
          {/* // iss ko alag  componet mai karna hai infuture  --end */}





        </Animated.View>
      </View>
    </Modal>
  );
}
