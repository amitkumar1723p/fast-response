import React, { useState } from "react";
import { TouchableOpacity, Text } from "react-native";

const OutlineButton = ({
    title,
    onPress,
    className = "",
    textClassName = "",
}) => {
    const [pressed, setPressed] = useState(false);

    return (
        <TouchableOpacity
            onPress={onPress}
            onPressIn={() => setPressed(true)}
            onPressOut={() => setPressed(false)}
            activeOpacity={1}
            className={`border border-blue-600 rounded-full py-4 items-center
        ${pressed ? "bg-blue-600" : "bg-transparent"}
        ${className}
      `}
        >
            <Text
                className={`text-[16px] font-poppinsBold
          ${pressed ? "text-white" : "text-blue-600"}
          ${textClassName}
        `}
            >
                {title}
            </Text>
        </TouchableOpacity>
    );
};

export default OutlineButton;
