import apiClient from "../../../services/apiClient"

export const loginApi = async (credentials) => {
  const response = await apiClient.post(
    "/auth/login",
    new URLSearchParams(credentials),
    {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    }
  );
  return response.data;
};

export const registerApi = async (payload) => {
  const response = await apiClient.post("/auth/register", payload);
  return response.data;
};
