
import React, {
  forwardRef,
  useMemo,
  useImperativeHandle,
  useRef,
  useCallback,
} from 'react';
import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetBackdrop,
} from '@gorhom/bottom-sheet';

const CommonBottomSheet = forwardRef(
  (
    {
      snapPoints = ['50%'],
      defaultIndex = 0,
      children,
      onChange,
      enablePanDownToClose = true,
    },
    ref
  ) => {
    const bottomSheetRef = useRef(null);

    const memoSnapPoints = useMemo(() => snapPoints, [snapPoints]);

    // 🔥 BACKDROP (black background)
    const renderBackdrop = useCallback(
      (props) => (
        <BottomSheetBackdrop
          {...props}
          appearsOnIndex={0}
          disappearsOnIndex={-1}
          pressBehavior="close"   // 👈 background tap = close
          opacity={0.4}           // 👈 halka black (0.3–0.5 best)
        />
      ),
      []
    );

    // expose functions
    useImperativeHandle(ref, () => ({
      open: () => bottomSheetRef.current?.present(),
      close: () => bottomSheetRef.current?.dismiss(),
    }));

    return (
      <BottomSheetModal
        ref={bottomSheetRef}
        snapPoints={memoSnapPoints}
        index={defaultIndex}
        enablePanDownToClose={enablePanDownToClose}
        onChange={onChange}
        backdropComponent={renderBackdrop}  // 👈 IMPORTANT
  // 🔥 KEYBOARD HANDLING (MOST IMPORTANT)
  keyboardBehavior="interactive"
  keyboardBlurBehavior="restore"
  // android_keyboardInputMode="adjustResize"
      >
        <BottomSheetView style={{ flex: 1 }}>
          {children}
        </BottomSheetView>
      </BottomSheetModal>
    );
  }
);

export default CommonBottomSheet;
