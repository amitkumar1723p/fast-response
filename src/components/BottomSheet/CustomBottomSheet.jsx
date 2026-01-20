
// import React, {
//   forwardRef,
//   useMemo,
//   useImperativeHandle,
//   useRef,
//   useCallback,
// } from 'react';
// import {
//   BottomSheetModal,
//   BottomSheetView,
//   BottomSheetBackdrop,
// } from '@gorhom/bottom-sheet';

// const CommonBottomSheet = forwardRef(
//   (
//     {
//       snapPoints = ['50%'],
//       defaultIndex = 0,
//       children,
//       onChange,
//       enablePanDownToClose = true,
//     },
//     ref
//   ) => {
//     const bottomSheetRef = useRef(null);

//     const memoSnapPoints = useMemo(() => snapPoints, [snapPoints]);

//     // 🔥 BACKDROP (black background)
//     const renderBackdrop = useCallback(
//       (props) => (
//         <BottomSheetBackdrop
//           {...props}
//           appearsOnIndex={0}
//           disappearsOnIndex={-1}
//           pressBehavior="close"   // 👈 background tap = close
//           opacity={0.4}           // 👈 halka black (0.3–0.5 best)
//         />
//       ),
//       []
//     );

//     // expose functions
//     useImperativeHandle(ref, () => ({
//       open: () => bottomSheetRef.current?.present(),
//       close: () => bottomSheetRef.current?.dismiss(),
//     }));

//     return (
//       <BottomSheetModal
//         ref={bottomSheetRef}
//         snapPoints={memoSnapPoints}
//         index={defaultIndex}
//         enablePanDownToClose={enablePanDownToClose}
//         onChange={onChange}
//         backdropComponent={renderBackdrop}  // 👈 IMPORTANT
//   // 🔥 KEYBOARD HANDLING (MOST IMPORTANT)
//   keyboardBehavior="interactive"
//   keyboardBlurBehavior="restore"
//   // android_keyboardInputMode="adjustResize"
//       >
//         <BottomSheetView style={{ flex: 1 }}>
//           {children}
//         </BottomSheetView>
//       </BottomSheetModal>
//     );
//   }
// );

// export default CommonBottomSheet;


// components/BottomSheet/CustomBottomSheet.jsx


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


import {
  useSharedValue,
  useAnimatedReaction,
} from 'react-native-reanimated';

import { scheduleOnRN } from 'react-native-worklets';
const CustomBottomSheet = forwardRef(
  (
    {
      snapPoints = ['50%'],
      defaultIndex = 0,
      children,
      onChange,
      enablePanDownToClose = true,
      /** 🔥 NEW */
      onSheetHeightChange,
      /** 🔥 NEW PROPS */
      showBackdrop = true,   // booking screen → false
      fixed = false,         // booking screen → true
    },
    ref
  ) => {
    const bottomSheetRef = useRef(null);
    const memoSnapPoints = useMemo(() => snapPoints, [snapPoints]);
    
    /** 🔹 Conditional Backdrop */
    const renderBackdrop = useCallback(
      (props) =>
        showBackdrop ? (
          <BottomSheetBackdrop
            {...props}
            appearsOnIndex={0}
            disappearsOnIndex={-1}
            pressBehavior="close"
            opacity={0.35}
          />
        ) : null,
      [showBackdrop]
    );

    /** 🔹 Expose API */
    useImperativeHandle(ref, () => ({
      open: () => bottomSheetRef.current?.present(),
      close: () => bottomSheetRef.current?.dismiss(),
    }));

   const animatedPosition = useSharedValue(0);

      /** 🔥 HEIGHT TRACKING */
    useAnimatedReaction(
      () => animatedPosition.value,
      (current, prev) => {
        if (current !== prev && onSheetHeightChange) {
          scheduleOnRN(onSheetHeightChange, current);
        }
      },
      [onSheetHeightChange]
    );

    return (
      <BottomSheetModal
        ref={bottomSheetRef}
        index={defaultIndex}
        snapPoints={memoSnapPoints}
        onChange={onChange}

        /** 🔥 FIXED BEHAVIOR */
        enablePanDownToClose={fixed ? false : enablePanDownToClose}

        backdropComponent={renderBackdrop}

        keyboardBehavior="interactive"
        keyboardBlurBehavior="restore"
        animatedPosition={animatedPosition} // 🔥 IMPORTANT
        backgroundStyle={{
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
        }}
        handleIndicatorStyle={{
          width: 40,
          height: 4,
          backgroundColor: '#D1D5DB',
        }}
      >
        <BottomSheetView style={{ flex: 1 }}>
          {children}
        </BottomSheetView>
      </BottomSheetModal>
    );
  }
);

export default CustomBottomSheet;
