// src/utils/notifications/foregroundHandler.js

import messaging from "@react-native-firebase/messaging";
import notifee, {
  AndroidStyle,
  AndroidImportance,
  AndroidVisibility,
  AndroidColor,
  EventType,
} from "@notifee/react-native";
import { Linking } from "react-native";

// ─────────────────────────────────────────────────────────────────────────────
// 📦 CHANNEL SETUP
// Call this once at app startup (e.g. in App.js useEffect)
// ─────────────────────────────────────────────────────────────────────────────
export async function createNotificationChannels() {
  // Client channel — high importance, vibration, lights
  await notifee.createChannel({
    id: "client_channel",
    name: "Client Notifications",
    importance: AndroidImportance.HIGH,
    visibility: AndroidVisibility.PUBLIC,
    vibration: true,
    vibrationPattern: [0, 300, 200, 300],
    lights: true,
    lightColor: AndroidColor.GREEN,
    sound: "default",
  });

  // Technician channel
  await notifee.createChannel({
    id: "technician_channel",
    name: "Technician Notifications",
    importance: AndroidImportance.HIGH,
    visibility: AndroidVisibility.PUBLIC,
    vibration: true,
    vibrationPattern: [0, 400, 150, 400],
    lights: true,
    lightColor: AndroidColor.BLUE,
    sound: "default",
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 🔔 NOTIFICATION BUILDERS
// Each type gets its own builder for clean separation
// ─────────────────────────────────────────────────────────────────────────────

/**
 * WORK APPROVED — shown to client when technician accepts job
 */
async function showWorkApprovedNotification(data, channelId) {
  await notifee.displayNotification({
    id: `work_approved_${data.workId ?? Date.now()}`,
    title: `<b>✅ Work Approved</b>`,
    body: `<b>${data.technicianName ?? "Your technician"}</b> is on the way`,

    android: {
      channelId,
      smallIcon: "ic_stat_notify",           // white silhouette icon (required)
      largeIcon: data.technicianAvatar ?? "ic_launcher_round",
      color: "#16a34a",                       // green accent
      importance: AndroidImportance.HIGH,
      visibility: AndroidVisibility.PUBLIC,

      // Rich expanded view
      style: {
        type: AndroidStyle.BIGTEXT,
        text:
          `🔧 <b>Service:</b>  ${data.service ?? "—"}\n` +
          `👨‍🔧 <b>Technician:</b>  ${data.technicianName ?? "—"}\n` +
          `🕐 <b>ETA:</b>  ${data.eta ?? "Calculating..."}`,
      },

      // Notification group (bundle similar notifications)
      groupId: "service_updates",
      groupSummary: false,

      // Progress bar (indeterminate — technician en route)
      progress: {
        indeterminate: true,
      },

      // Timestamp
      timestamp: Date.now(),
      showTimestamp: true,

      // Action buttons
      actions: [
        {
          title: "🗺️  Track Technician",
          pressAction: {
            id: "track_technician",
            launchActivity: "default",       // brings app to foreground
          },
        },
        {
          title: "📞  Call Now",
          pressAction: {
            id: "call_client",
          },
        },
        {
          title: "✕  Dismiss",
          pressAction: {
            id: "dismiss_notification",
          },
        },
      ],

      // Attach data for action handler
      data,
    },

    // iOS config (if needed)
    ios: {
      categoryId: "work_approved",
      attachments: data.technicianAvatar
        ? [{ url: data.technicianAvatar }]
        : [],
      sound: "default",
      badgeCount: 1,
    },

    data,
  });
}

/**
 * DISPATCH — shown to technician when job is dispatched
 */
async function showDispatchNotification(data, channelId) {
  await notifee.displayNotification({
    id: `dispatch_${data.workId ?? Date.now()}`,
    title: `<b>🚗 New Job Dispatched</b>`,
    body: `New service request waiting for you`,

    android: {
      channelId,
      smallIcon: "ic_stat_notify",
      color: "#2563eb",
      importance: AndroidImportance.HIGH,
      visibility: AndroidVisibility.PUBLIC,

      style: {
        type: AndroidStyle.BIGTEXT,
        text:
          `🔧 <b>Service:</b>  ${data.service ?? "—"}\n` +
          `👤 <b>Client:</b>  ${data.clientName ?? "—"}\n` +
          `📍 <b>Location:</b>  ${data.address ?? "See app for details"}`,
      },

      groupId: "service_updates",
      timestamp: Date.now(),
      showTimestamp: true,

      actions: [
        {
          title: "✅  Accept Job",
          pressAction: {
            id: "accept_job",
            launchActivity: "default",
          },
        },
        {
          title: "📞  Call Client",
          pressAction: {
            id: "call_client",
          },
        },
        {
          title: "✕  Decline",
          pressAction: {
            id: "decline_job",
          },
        },
      ],

      data,
    },

    data,
  });
}

/**
 * INPROGRESS — job started
 */
async function showInProgressNotification(data, channelId) {
  await notifee.displayNotification({
    id: `inprogress_${data.workId ?? Date.now()}`,
    title: `<b>🔧 Work In Progress</b>`,
    body: `${data.technicianName ?? "Technician"} has started the service`,

    android: {
      channelId,
      smallIcon: "ic_stat_notify",
      color: "#d97706",
      importance: AndroidImportance.DEFAULT,
      ongoing: true,                          // sticky — can't be dismissed
      autoCancel: false,

      style: {
        type: AndroidStyle.BIGTEXT,
        text:
          `🔧 <b>Service:</b>  ${data.service ?? "—"}\n` +
          `⏱️ <b>Started at:</b>  ${new Date().toLocaleTimeString()}`,
      },

      actions: [
        {
          title: "📍  View Progress",
          pressAction: {
            id: "track_technician",
            launchActivity: "default",
          },
        },
      ],

      data,
    },

    data,
  });
}

/**
 * COMPLETED — job done
 */
async function showCompletedNotification(data, channelId) {
  await notifee.displayNotification({
    id: `complete_${data.workId ?? Date.now()}`,
    title: `<b>🎉 Service Completed!</b>`,
    body: `Your service has been completed successfully`,

    android: {
      channelId,
      smallIcon: "ic_stat_notify",
      color: "#7c3aed",
      importance: AndroidImportance.HIGH,

      style: {
        type: AndroidStyle.BIGTEXT,
        text:
          `🔧 <b>Service:</b>  ${data.service ?? "—"}\n` +
          `👨‍🔧 <b>Technician:</b>  ${data.technicianName ?? "—"}\n` +
          `⭐ Please rate your experience`,
      },

      actions: [
        {
          title: "⭐  Rate Service",
          pressAction: {
            id: "rate_service",
            launchActivity: "default",
          },
        },
      ],

      data,
    },

    data,
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 🎯 ACTION HANDLER
// Handles button taps on notifications (foreground + background)
// ─────────────────────────────────────────────────────────────────────────────
export function registerNotificationActionHandler(navigationRef) {
  return notifee.onForegroundEvent(({ type, detail }) => {
    const { notification, pressAction } = detail;
    const data = notification?.data ?? {};

    if (type === EventType.ACTION_PRESS) {
      handleNotificationAction(pressAction?.id, data, navigationRef);
    }

    if (type === EventType.DISMISSED) {
      console.log("🔕 Notification dismissed:", notification?.id);
    }
  });
}

/**
 * Register background action handler — call outside any component
 * e.g. index.js / App.js root level
 */
export function registerBackgroundActionHandler(navigationRef) {
  notifee.onBackgroundEvent(async ({ type, detail }) => {
    const { notification, pressAction } = detail;
    const data = notification?.data ?? {};

    if (type === EventType.ACTION_PRESS) {
      await handleNotificationAction(pressAction?.id, data, navigationRef);
      // Dismiss notification after action
      if (notification?.id) {
        await notifee.cancelNotification(notification.id);
      }
    }
  });
}

async function handleNotificationAction(actionId, data, navigationRef) {
  switch (actionId) {

    case "track_technician":
      // Navigate to tracking screen
      navigationRef?.current?.navigate("TechnicianTracking", {
        workId: data.workId,
        technicianId: data.technicianId,
        bookingData: {
          service: data.service,
          date: data.date,
          time: data.time,
        },
      });
      break;

    case "call_client":
      // Dial phone directly
      if (data.phone) {
        await Linking.openURL(`tel:${data.phone}`);
      } else {
        console.warn("📞 No phone number in notification data");
      }
      break;

    case "accept_job":
      navigationRef?.current?.navigate("TechnicianTracking", {
        workId: data.workId,
        technicianId: data.technicianId,
        bookingData: {
          service: data.service,
          date: data.date,
          time: data.time,
        },
      });
      break;

    case "decline_job":
      console.log("❌ Job declined from notification:", data.workId);
      // Optionally call your API to decline
      break;

    case "rate_service":
      navigationRef?.current?.navigate("RateService", {
        workId: data.workId,
      });
      break;

    case "dismiss_notification":
      // Nothing — notifee auto-cancels on tap
      break;

    default:
      // Default tap (not a button) — open app to tracking
      if (data.workId) {
        navigationRef?.current?.navigate("TechnicianTracking", {
          workId: data.workId,
          technicianId: data.technicianId,
          bookingData: {
            service: data.service,
            date: data.date,
            time: data.time,
          },
        });
      }
      break;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// 🔥 MAIN FOREGROUND MESSAGE HANDLER
// ─────────────────────────────────────────────────────────────────────────────
export function registerForegroundHandler() {
  messaging().onMessage(async (remoteMessage) => {
    const { data } = remoteMessage;

    console.log("📩 FCM Foreground message:", JSON.stringify(data, null, 2));

    if (!data) return;

    // Determine channel by role
    const channelId =
      data.role === "TECHNICIAN" ? "technician_channel" : "client_channel";

    // Route to correct notification builder by type
    switch (data.type) {

      case "WORK_APPROVED":
        await showWorkApprovedNotification(data, channelId);
        break;

      case "DISPATCH":
        await showDispatchNotification(data, channelId);
        break;

      case "INPROGRESS":
        await showInProgressNotification(data, channelId);
        break;

      case "COMPLETE":
        await showCompletedNotification(data, channelId);
        break;

      default:
        console.warn("⚠️ Unknown notification type:", data.type);
        break;
    }
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 📋 USAGE — In your App.js
// ─────────────────────────────────────────────────────────────────────────────
/*

import { NavigationContainer, createNavigationContainerRef } from "@react-navigation/native";
import {
  createNotificationChannels,
  registerForegroundHandler,
  registerNotificationActionHandler,
  registerBackgroundActionHandler,
} from "./src/utils/notifications/foregroundHandler";

export const navigationRef = createNavigationContainerRef();

// ── BACKGROUND handler — must be at ROOT level, outside component ──
registerBackgroundActionHandler(navigationRef);

export default function App() {
  useEffect(() => {
    // 1. Create channels on startup
    createNotificationChannels();

    // 2. Start foreground FCM listener
    registerForegroundHandler();

    // 3. Register foreground action listener (returns unsubscribe fn)
    const unsubscribe = registerNotificationActionHandler(navigationRef);
    return () => unsubscribe();
  }, []);

  return (
    <NavigationContainer ref={navigationRef}>
      ...
    </NavigationContainer>
  );
}

*/