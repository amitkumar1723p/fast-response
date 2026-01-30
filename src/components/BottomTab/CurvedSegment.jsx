import React from "react";
import Svg, { Path } from "react-native-svg";

 function CurvedSegment({ x, width, label }) {
  return (
    <Svg width={width} height={160}>
      <Path
        d={`
          M 0 120
          Q ${width / 2} 0 ${width} 120
          L ${width} 160
          L 0 160
          Z
        `}
        fill="#2563EB"
      />
    </Svg>
  );
}


 
import { View, ScrollView, Dimensions, Text } from "react-native";
 

const { width } = Dimensions.get("window");
const SEGMENT_WIDTH = width * 0.6;

export  default function SegmentedCurvedCarousel() {
  const data = ["1", "2", "3", "4", "5"];

  return (
    <ScrollView
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      snapToInterval={SEGMENT_WIDTH}
      decelerationRate="fast"
      contentContainerStyle={{
        paddingHorizontal: (width - SEGMENT_WIDTH) / 2,
      }}
    >
      {data.map((item, index) => (
        <View key={index} style={{ width: SEGMENT_WIDTH }}>
          
          {/* CURVED SHAPE */}
          <CurvedSegment width={SEGMENT_WIDTH} />

          {/* CONTENT INSIDE CURVE */}
          <View
            style={{
              position: "absolute",
              bottom: 25,
              alignSelf: "center",
            }}
          >
            <Text style={{ color: "#fff", fontSize: 18 }}>
              Step {item}
            </Text>
          </View>

        </View>
      ))}
    </ScrollView>
  );
}
