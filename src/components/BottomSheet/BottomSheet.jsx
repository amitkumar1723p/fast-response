import React, { useRef, useMemo } from 'react';
import { View, Text, Button } from 'react-native';
import BottomSheet from '@gorhom/bottom-sheet';

const MyBottomSheet = () => {
  const bottomSheetRef = useRef(null);

  // heights
  const snapPoints = useMemo(() => ['25%', '50%'], []); 

  return (
    <View style={{ flex: 1 }}>
      <Button
        title="Open Bottom Sheet"
        onPress={() => bottomSheetRef.current?.expand()}
      />

      <BottomSheet
        ref={bottomSheetRef}
        index={-1} // closed by default
        snapPoints={snapPoints}
        enablePanDownToClose
      >
        <View style={{ padding: 16 }}>
          <Text>👋 Bhai ye Bottom Sheet hai</Text>
        </View>
      </BottomSheet>
    </View>
  );
};

export default MyBottomSheet;
