import notifee, { EventType } from "@notifee/react-native";
import { Linking } from "react-native";
import { navigate } from "../navigation/navigationService";

/**
 * 🔥 FOREGROUND ACTION HANDLER
 * App open ho tab button click yaha ayega
 */
export function registerForegroundNotificationActions() {   

    return notifee.onForegroundEvent(async ({ type, detail }) => {

        const { pressAction, notification } = detail;
        const data = notification?.data;

        if (type === EventType.ACTION_PRESS) {

            switch (pressAction?.id) {

                /**
                 * 📍 TRACK WORK CLICK
                 */
                
                
                case "track_work":
                    navigate("technician-tracking+", {
                        workId: data?.workId,
                        technicianId: data?.technicianId,
                        bookingData: {
                            service: data?.service,
                            date: data?.date,
                            time: data?.time,
                        },
                    });
                    break;

                /**
                 * 📞 CALL NOW CLICK
                 */
                case "call_now":
                    if (data?.phone) {
                        Linking.openURL(`tel:${data.phone}`);
                    }
                    break;
            }
        }
    });
}