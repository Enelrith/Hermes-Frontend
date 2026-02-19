"use server";

import axios, { isAxiosError } from "axios";
import { getBackendUrl } from "@/lib/utils";

export async function handleRegister(formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");
  const rePassword = formData.get("rePassword");

  if (password !== rePassword) {
    return { error: "Passwords do not match" };
  }

  try {
    await axios.post(getBackendUrl() + "/users", {
      email,
      password,
      rePassword,
    });
    return { success: true };
  } catch (error) {
    if (isAxiosError(error)) {
      return {
        error: error.response?.data?.message || "Something went wrong",
      };
    }
  }
}
