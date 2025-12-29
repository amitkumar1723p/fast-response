import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { View, Text, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

const Tab = createBottomTabNavigator();


const Home = () => <View />;
const Categories = () => <View />;
const Tracking = () => <View />;
const Trending = () => <View />;
const More = () => <View />;


function CustomTabBar({ state, descriptors, navigation }) {
  return (
    <View className="absolute bottom-0 left-0 right-0 bg-white h-[72px] rounded-t-3xl flex-row items-center justify-between px-3 shadow-lg">
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        if (route.name === "Tracking") {
          return (
            <TouchableOpacity
              key={route.key}
              onPress={() => navigation.navigate(route.name)}
              activeOpacity={0.8}
              className="w-[90px] h-[90px] bg-white rounded-full items-center justify-center -mt-10 shadow-xl"
            >
              <Icon
                name="git-compare-outline"
                size={28}
                color={isFocused ? "#2563EB" : "#6B7280"}
              />
              <Text
                className={`text-xs mt-1 ${
                  isFocused ? "text-blue-600" : "text-gray-500"
                }`}
              >
                Tracking
              </Text>
            </TouchableOpacity>
          );
        }

        const iconName = {
          Home: "home-outline",
          Categories: "grid-outline",
          Trending: "trending-up-outline",
          More: "settings-outline",
        }[route.name];

        return (
          <TouchableOpacity
            key={route.key}
            onPress={() => navigation.navigate(route.name)}
            className="flex-1 items-center justify-center"
            activeOpacity={0.7}
          >
            <Icon
              name={iconName}
              size={24}
              color={isFocused ? "#2563EB" : "#9CA3AF"}
            />
            <Text
              className={`text-xs mt-1 ${
                isFocused ? "text-blue-600" : "text-gray-400"
              }`}
            >
              {route.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Categories" component={Categories} />
      <Tab.Screen name="Tracking" component={Tracking} />
      <Tab.Screen name="Trending" component={Trending} />
      <Tab.Screen name="More" component={More} />
    </Tab.Navigator>
  );
}
