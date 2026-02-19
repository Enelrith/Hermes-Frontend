"use client";

import { handleRegister } from "@/app/actions/register";

export default function RegisterForm() {
  const formAction = (formData: FormData) => {
    handleRegister(formData);
  };

  return (
    <section className="user-register">
      <form
        action={formAction}
        className="register-form flex flex-col bg-slate-100 rounded-2xl  m-auto mt-20 w-100 h-auto gap-y-5 pb-5"
      >
        <h2 className="text-center mt-2 ml-auto mr-auto font-light text-xl border-b border-b-gray-300 w-80 pb-2">
          Create your account
        </h2>
        <div className="register-info pl-10 font-light text-lg flex flex-col gap-y-7 pr-10">
          <div className="register-email-wrapper gap-y-1 font-light">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              className="w-full bg-slate-50 outline outline-gray-600 pl-2"
              required
            ></input>
          </div>
          <div className="register-password-wrapper">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              name="password"
              className="w-full bg-slate-50 outline outline-gray-600 pl-2"
              required
            ></input>
          </div>
          <div className="register-repeat-password-wrapper">
            <label htmlFor="rePassword">Repeat Password:</label>
            <input
              type="password"
              name="rePassword"
              className="w-full h-fit bg-slate-50 outline outline-gray-600 pl-2"
              required
            ></input>
          </div>
        </div>
        <button className="bg-blue-600 w-fit m-auto p-2 rounded-lg hover:cursor-pointer text-gray-100 text-shadow-xs text-shadow-black">
          Register
        </button>
      </form>
    </section>
  );
}
