import React from "react";
import { Pressable, Text, ActivityIndicator } from "react-native";


const DarkbgButtom = ({
    title,
    onPress,
    loading = false,
    disabled = false,
    bgColor = "bg-blue-600",          // ⭐ default blue
    textColor = "text-white",
    className = "",
    textClassName = "",
}) => {
    const isDisabled = disabled || loading;

    return (
        <Pressable
            onPress={onPress}
            disabled={isDisabled}
            className={`
        rounded-xl py-4 items-center
        ${isDisabled ? "bg-gray-300" : bgColor}
        ${className}
      `}
            android_ripple={{ color: "#00000020" }}
        >
            {loading ? (
                <ActivityIndicator size="small" color="#fff" />
            ) : (
                <Text
                    className={`
            text-[16px] font-heading
            ${isDisabled ? "text-gray-500" : textColor}
            ${textClassName}
          `}
                >
                    {title}
                </Text>
            )}
        </Pressable>
    );
};

export default DarkbgButtom;


