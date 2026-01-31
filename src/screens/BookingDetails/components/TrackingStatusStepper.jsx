import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useRoute } from '@react-navigation/native';
import { getSocket } from '../../../utils/socket';

/**
 * UI steps (fixed)
 */
const STEPS = [
  { label: 'OPEN', icon: 'checkmark' },
  { label: 'DISPATCH', icon: 'car' },
  { label: 'IN PROGRESS', icon: 'ellipsis-horizontal' },
  { label: 'CONFIRM', icon: 'checkmark-done' },
];

/**
 * Backend status order
 * 👇 only statuses we want to show in UI
 */
const STEP_ORDER = [
  'open',
  'dispatch',
  'inprogress',
  'confirm',
];

const TrackingStatusStepper = () => {
  const route = useRoute();
  const { workId } = route.params || {};

  // 👇 backend driven state
  const [currentStatus, setCurrentStatus] = useState('open');
  console.log(currentStatus ,"currentStatus")
  /**
   * 🔌 Socket: listen to backend status change
   */
  useEffect(() => {
    if (!workId) return;

    const socket = getSocket();

    socket.on(`work_status_changed-${workId}`, (payload) => {
       console.log('work_status_changed' , )
      console.log('status payload:', payload);

      if (payload?.status && STEP_ORDER.includes(payload.status)) {
        setCurrentStatus(payload.status); // ✅ DIRECT backend value
      }
    });

    return () => {
      socket.off(`work_status_changed-${workId}`);
    };
  }, [workId]);

  const currentIndex = STEP_ORDER.indexOf(currentStatus);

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
