"use client";

import { getBackendUrl } from "@/lib/utils";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function LoginForm() {
  const router = useRouter();
  localStorage.clear();

  const handleLogin = (formData: FormData) => {
    const email = formData.get("email");
    const password = formData.get("password");

    axios
      .post(getBackendUrl() + "/auth", {
        email: email,
        password: password,
      })
      .then(function (response) {
        if (response.status == 200) {
          localStorage.setItem("accessToken", response.data.accessToken);
          localStorage.setItem("expiresIn", response.data.expiresIn);
          localStorage.setItem("email", response.data.email);
          localStorage.setItem("refreshToken", response.data.refreshToken);

          router.push("/");
        }
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  return (
    <section className="login-section flex flex-col bg-slate-100 rounded-2xl  m-auto mt-20 w-100 h-auto gap-y-5">
      <h2 className="text-center mt-2 ml-auto mr-auto font-light text-xl border-b border-b-gray-300 w-80 pb-2">
        Login
      </h2>
      <form
        action={handleLogin}
        className="login-form flex flex-col bg-slate-100 rounded-2xl  m-auto w-100 h-auto gap-y-5 pb-5"
      >
        <div className="register-info pl-10 font-light text-lg flex flex-col gap-y-7 pr-10">
          <div className="login-email-wrapper gap-y-1 font-light">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              name="email"
              className="w-full bg-slate-50 outline outline-gray-600 pl-2"
            ></input>
          </div>
          <div className="login-password-wrapper gap-y-1 font-light">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              className="password w-full bg-slate-50 outline outline-gray-600 pl-2"
              name="password"
            ></input>
          </div>
        </div>
        <button className="bg-blue-600 w-fit m-auto p-2 rounded-lg hover:cursor-pointer text-gray-100 text-shadow-xs text-shadow-black">
          Login
        </button>
      </form>
    </section>
  );
}
