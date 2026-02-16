 import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useRoute } from '@react-navigation/native';

import { getSocket } from '../../../utils/socket';
import { useGetTrackingStatusQuery } from '../../../redux/api/Booking';

/**
 * UI Steps (Technician Flow)
 */
const STEPS = [
  { label: 'APPROVED', icon: 'checkmark' },
  { label: 'DISPATCH', icon: 'car' },
  { label: 'IN PROGRESS', icon: 'time' },
  { label: 'COMPLETE', icon: 'checkmark-done' },
  { label: 'PAYMENT', icon: 'wallet' },
];

/**
 * Backend Status Mapping
 */
const STEP_ORDER = [
  'approved',
  'dispatch',
  'inprogress',
  'complete',
  'payment',
];

const TrackingStatusStepper = ({setCurrentStatus , currentStatus}) => {

  const route = useRoute();
  const { workId } = route.params || {};

//   const [currentStatus, setCurrentStatus] = useState('approved');

  /**
   * 1️⃣ Initial API Status
   */
  const { data, isSuccess } = useGetTrackingStatusQuery(workId, {
    skip: !workId,
  });

  useEffect(() => {
    if (isSuccess && data?.status) {
      if (STEP_ORDER.includes(data.status)) {
        setCurrentStatus(data.status);
      }
    }
  }, [isSuccess, data]);

  /**
   * 2️⃣ Realtime Socket Update
   */
  useEffect(() => {
    if (!workId) return;

    const socket = getSocket();

    socket.emit('join_room', `work-${workId}`);

    socket.on('work_status_update', payload => {
      if (STEP_ORDER.includes(payload?.status)) {
        setCurrentStatus(payload.status);
      }
    });

    return () => {
      socket.emit('leave_room', `work-${workId}`);
      socket.off('work_status_update');
    };
  }, [workId]);

  /**
   * Current Index
   */
  const currentIndex = STEP_ORDER.indexOf(currentStatus);

  /**
   * UI
   */
  return (
    <View className="bg-white mx-4 rounded-2xl px-3 py-5 border border-gray-200 mt-3">

      <View className="flex-row justify-between items-center">

        {STEPS.map((step, index) => {

          const isCompleted = index < currentIndex;
          const isActive = index === currentIndex;

          return (
            <View key={step.label} className="flex-1 items-center">

              {/* CONNECTOR */}
              {index !== 0 && (
                <View
                  className={`absolute top-5 left-[-50%] h-[2px] w-full
                  ${index <= currentIndex ? 'bg-green-500' : 'bg-gray-300'}`}
                />
              )}

              {/* CIRCLE */}
              <View
                className={`
                h-10 w-10 rounded-full items-center justify-center z-10
                ${isCompleted && 'bg-green-100'}
                ${isActive && 'bg-blue-600'}
                ${!isCompleted && !isActive && 'bg-gray-200'}
                `}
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
                className={`
                text-[10px] mt-2 text-center
                ${isActive && 'text-blue-600 font-heading'}
                ${isCompleted && 'text-gray-500 font-heading'}
                ${!isCompleted && !isActive && 'text-gray-400'}
                `}
              >
                {step.label}
              </Text>

            </View>
          );
        })}

      </View>

    </View>
  );
};

export default TrackingStatusStepper;

