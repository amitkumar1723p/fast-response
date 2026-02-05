import { useCallback } from "react";

const useDateTimeFormatter = () => {
  const formatDate = useCallback((iso = "") => {
    if (!iso) return "";
    return new Date(iso).toLocaleDateString("en-IN");
  }, []);

  const formatTime = useCallback((iso = "") => {
    if (!iso) return "";
    return new Date(iso).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }, []);

  const formatDateTime = useCallback((iso = "") => {
    if (!iso) return "";
    const date = new Date(iso);

    return `${date.toLocaleDateString("en-IN")} ${date.toLocaleTimeString(
      "en-IN",
      {
        hour: "2-digit",
        minute: "2-digit",
      }
    )}`;
  }, []);

  return {
    formatDate,
    formatTime,
    formatDateTime, // 🔥 optional but useful
  };
};

export default useDateTimeFormatter;
