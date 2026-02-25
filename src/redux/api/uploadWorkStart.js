import axios from "axios";
  import { getToken } from "../utils/keychainStorage";

export const uploadWorkStart = async (formData) => {

  const token = await getToken();

  return axios.post(
    "https://react-native-pz5p.onrender.com/api/work/start",
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    }
  );
};