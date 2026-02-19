"use server";

import { axiosAuth } from "@/lib/axios";
import { getBackendUrl } from "@/lib/utils";
import { isAxiosError } from "axios";

export async function logoutUser() {
  try {
    const response = await axiosAuth.post(getBackendUrl() + "/auth/logout", {
      email: localStorage.getItem("email"),
      refreshToken: localStorage.getItem("refreshToken"),
    });
    if (response.status == 200) localStorage.clear();
  } catch (error) {
    if (isAxiosError(error)) console.log(error.response?.data.message);
  }
}
