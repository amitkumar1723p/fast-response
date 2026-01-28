import { NativeModules } from "react-native";

const { GpsModule } = NativeModules;

const sleep = ms => new Promise(res => setTimeout(res, ms));

export const ensureGpsEnabled = async () => {

  // 1️⃣ Check GPS status
  const isEnabled = await GpsModule.isGpsEnabled();

  if (isEnabled) {
    return true;
  }

  // 2️⃣ If GPS OFF → show popup
  await GpsModule.enableGps();

  // 3️⃣ Wait until GPS ON (polling)
  let retries = 10; // wait max 10 sec

  while (retries > 0) {
    await sleep(1000);
    const status = await GpsModule.isGpsEnabled();

    if (status) {
      return true;
    }

    retries--;
  }

  throw new Error("GPS not enabled");
};
