import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
} from "react-native-reanimated";
import Icon from "react-native-vector-icons/Ionicons";

export default function FloatingBookingPill() {
  const expand = useSharedValue(0);

  const rStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: withSpring(expand.value ? 0 : 90) }],
    opacity: withSpring(expand.value ? 1 : 0.95),
  }));

  return (
    <Animated.View

      style={[
        {
          position: "absolute",
          bottom: 95,
          alignSelf: "center",
          zIndex: 100,
          backgroundColor:"red"
        },
        rStyle,
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => (expand.value = expand.value ? 0 : 1)}
        style={{
          backgroundColor: "rgba(255,255,255,0.85)",
          paddingHorizontal: 18,
          paddingVertical: 12,
          borderRadius: 28,
          flexDirection: "row",
          alignItems: "center",
          shadowColor: "#000",
          shadowOpacity: 0.12,
          shadowRadius: 20,
          elevation: 18,
        }}
      >
        <View
          style={{
            height: 36,
            width: 36,
            borderRadius: 18,
            backgroundColor: "#2563EB",
            alignItems: "center",
            justifyContent: "center",
            marginRight: 12,
          }}
        >
          <Icon name="snow-outline" size={18} color="white" />
        </View>

        <View>
          <Text style={{ fontWeight: "700", fontSize: 14 }}>
            AC Service
          </Text>
          <Text style={{ fontSize: 11, color: "#6B7280" }}>
            Technician arriving
          </Text>
        </View>

        <Icon
          name="chevron-up"
          size={18}
          color="#9CA3AF"
          style={{ marginLeft: 14 }}
        />
      </TouchableOpacity>
    </Animated.View>
  );
}
