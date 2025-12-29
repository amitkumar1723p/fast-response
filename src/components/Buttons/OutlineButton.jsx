import React, { useState } from "react";
import { TouchableOpacity, Text, ActivityIndicator } from "react-native";

const OutlineButton = ({
    title,
    onPress,
    disabled = false,
    loading = false,
    className = "",
    textClassName = "",
}) => {
    const [pressed, setPressed] = useState(false);

    const isDisabled = disabled || loading;

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={isDisabled}
            onPressIn={() => !isDisabled && setPressed(true)}
            onPressOut={() => setPressed(false)}
            activeOpacity={1}
            className={`border rounded-full py-4 items-center
        ${isDisabled ? "border-gray-300 bg-gray-200" : "border-blue-600"}
        ${pressed && !isDisabled ? "bg-blue-600" : ""}
        ${className}
      `}
        >
            {loading ? (
                <ActivityIndicator size="small" color="#2563EB" />
            ) : (
                <Text
                    className={`text-[16px] font-poppinsBold
            ${isDisabled
                            ? "text-gray-400"
                            : pressed
                                ? "text-white"
                                : "text-blue-600"
                        }
            ${textClassName}
          `}
                >
                    {title}
                </Text>
            )}
        </TouchableOpacity>
    );
};

export default OutlineButton;
