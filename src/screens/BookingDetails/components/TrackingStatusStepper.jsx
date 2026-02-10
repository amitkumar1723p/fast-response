import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useRoute } from '@react-navigation/native';

import { getSocket } from '../../../utils/socket';
import { useGetTrackingStatusQuery } from '../../../redux/api/Booking';

/**
 * UI steps (⚠️ DO NOT CHANGE – UI depends on this)
 */
const STEPS = [
  { label: 'OPEN', icon: 'checkmark' },
  { label: 'DISPATCH', icon: 'car' },
  { label: 'IN PROGRESS', icon: 'ellipsis-horizontal' },
  { label: 'CONFIRM', icon: 'checkmark-done' },
   { label: 'Complete', icon: 'checkmark-done' }, //abi add kiya hai
];

/**
 * Backend → UI status mapping order
 * (⚠️ backend se jo status aata hai wahi use hoga)
 */
const STEP_ORDER = [
  'open',
  'dispatch',
  'inprogress',
  'confirm',
  'completed',   // ✅ VERY IMPORTANT
];

const TrackingStatusStepper = () => {
  const route = useRoute();
  const { workId } = route.params || {};

  /**
   * 🔹 Current status shown in UI
   * Default = 'open'
   */
  const [currentStatus, setCurrentStatus] = useState('open');
  console.log(workId, "workId")

  /**
   * ======================================================
   * 1️⃣ RTK QUERY → INITIAL STATUS (SOURCE OF TRUTH)
   * ======================================================
   * App open / refresh / resume pe
   * → yahin se correct status milega
   */
  const {
    data: trackingData,
    isSuccess,
  } = useGetTrackingStatusQuery(workId, {
    skip: !workId, // ⛔ workId na ho to API mat chalao
  });

  console.log(trackingData, "trackingData")

  /**
   * ✅ API se jo status aaya
   * → usko UI state me set karo
   */
  useEffect(() => {
    if (isSuccess && trackingData?.status) {
      if (STEP_ORDER.includes(trackingData.status)) {
        setCurrentStatus(trackingData.status);
      }
    }
  }, [isSuccess, trackingData]);

  /**
   * ======================================================
   * 2️⃣ SOCKET → REALTIME STATUS UPDATE
   * ======================================================
   * Backend emit karta hai:
   *   io.to(work-${workId}).emit("work_status_update", {...})
   */
  useEffect(() => {
    if (!workId) return;

    const socket = getSocket();

    // 🔌 join work specific room
    socket.emit('join_room', `work-${workId}`);

    // 👂 listen realtime status
    socket.on('work_status_update', payload => {
      if (
        payload?.status &&
        STEP_ORDER.includes(payload.status)
      ) {
        setCurrentStatus(payload.status); // 🔥 realtime overwrite
      }
    });

    // 🧹 cleanup (VERY IMPORTANT)
    return () => {
      socket.emit('leave_room', `work-${workId}`);
      socket.off('work_status_update');
    };
  }, [workId]);

  /**
   * 🔹 current step index
   */
  const currentIndex = (() => {
    if (currentStatus === 'approved') return 0; // 👈 SAME AS OPEN
      console.log(currentStatus ,"currentStatus")
    return STEP_ORDER.indexOf(currentStatus);
  })();

  /**
   * ======================================================
   * UI (⚠️ EXACT SAME – NOTHING CHANGED)
   * ======================================================
   */
  return (
    <View className="bg-white rounded-2xl px-4 py-5 border border-gray-200">
      <View className="flex-row items-center">
        {STEPS.map((step, index) => {
          const isCompleted = index < currentIndex;
          const isActive = index === currentIndex;

          return (
            <React.Fragment key={step.label}>
              {/* STEP */}
              <View className="items-center">
                {/* CIRCLE */}
                <View
                  className={[
                    'h-10 w-10 rounded-full items-center justify-center',
                    isCompleted && 'bg-green-100',
                    isActive && 'bg-blue-600',
                    !isCompleted && !isActive && 'bg-gray-200',
                  ].join(' ')}
                >
                  <Ionicons
                    name={isCompleted ? 'checkmark' : step.icon}
                    size={18}
                    color={
                      isCompleted
                        ? '#22C55E'
                        : isActive
                          ? '#FFFFFF'
                          : '#9CA3AF'
                    }
                  />
                </View>

                {/* LABEL */}
                <Text
                  className={[
                    'text-[11px] mt-2 text-center',
                    isActive && 'text-blue-600 font-heading',
                    isCompleted && 'text-gray-500 font-heading',
                    !isCompleted && !isActive && 'text-gray-400',
                  ].join(' ')}
                >
                  {step.label}
                </Text>
              </View>

              {/* CONNECTOR LINE */}
              {index !== STEPS.length - 1 && (
                <View
                  className={[
                    'flex-1 h-[2px] mx-2',
                    index < currentIndex
                      ? 'bg-green-400'
                      : 'bg-gray-200',
                  ].join(' ')}
                />
              )}
            </React.Fragment>
          );
        })}
      </View>
    </View>
  );
};

export default TrackingStatusStepper;
