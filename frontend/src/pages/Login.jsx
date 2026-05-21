import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CarFront,
  Lock,
  User,
  ShieldCheck,
} from "lucide-react";
import {
  loginUser,
  registerUser,
} from "../api/authApi";
import toast from "react-hot-toast";

export default function Login() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("login");

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    username: "",
    password: "",
  });

  const submitForm = async (e) => {
    e.preventDefault();

    toast.dismiss();

    if (
      !form.username ||
      !form.password ||
      (mode === "register" &&
        (!form.firstName || !form.lastName))
    ) {
      toast.error("Please fill in all fields.");
      return;
    }

    try {
      if (mode === "register") {
        await registerUser(form);

        toast.success(
          "Account created successfully. Please login."
        );

        setMode("login");

        setForm({
          firstName: "",
          lastName: "",
          username: "",
          password: "",
        });
      } else {
        const res = await loginUser({
          username: form.username,
          password: form.password,
        });

        localStorage.setItem(
          "user",
          JSON.stringify(res.data.user)
        );

        toast.success("Login successful.");

        navigate("/dashboard");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Request failed."
      );
    }
  };

  const switchMode = () => {
    setMode(mode === "login" ? "register" : "login");

    toast.dismiss();

    setForm({
      firstName: "",
      lastName: "",
      username: "",
      password: "",
    });
  };

  return (
    <main className="grid min-h-screen bg-[#f6f8fb] lg:grid-cols-[1.15fr_0.85fr]">
      <section className="relative hidden overflow-hidden bg-slate-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(20,184,166,0.35),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.25),transparent_35%)]" />

        <div className="relative">
          <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-teal-500 shadow-xl shadow-teal-500/25">
            <CarFront size={30} />
          </div>

          <div className="mt-10 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-wide text-teal-200">
            <ShieldCheck size={15} />
            Car Wash System
          </div>

          <h1 className="mt-6 max-w-2xl text-5xl font-black leading-[1.05] tracking-tight">
            Manage car washing sales with speed and
            accuracy.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
            Record cars, manage packages, track
            services, receive payments, generate bills
            and prepare daily reports.
          </p>
        </div>

        <p className="relative text-sm font-medium text-slate-400">
          React • Tailwind CSS • Node.js • Express •
          MySQL
        </p>
      </section>

      <section className="flex items-center justify-center px-5 py-12">
        <form
          onSubmit={submitForm}
          className="w-full max-w-[460px] rounded-[34px] border border-slate-200 bg-white p-8 shadow-[0_25px_70px_rgba(15,23,42,0.08)]"
        >
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-3xl bg-teal-50 text-teal-700">
              <Lock size={28} />
            </div>

            <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-950">
              {mode === "login"
                ? "Welcome back"
                : "Create account"}
            </h2>

            <p className="mt-2 text-sm font-medium text-slate-500">
              {mode === "login"
                ? "Login to continue to your dashboard."
                : "Create receptionist account to continue."}
            </p>
          </div>

          <div className="mt-7 space-y-5">
            {mode === "register" && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-black text-slate-700">
                    First Name
                  </label>

                  <input
                    value={form.firstName}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        firstName: e.target.value,
                      })
                    }
                    placeholder="First name"
                    className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-semibold outline-none transition focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-black text-slate-700">
                    Last Name
                  </label>

                  <input
                    value={form.lastName}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        lastName: e.target.value,
                      })
                    }
                    placeholder="Last name"
                    className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-semibold outline-none transition focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-100"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-black text-slate-700">
                Username
              </label>

              <div className="flex h-12 items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 transition focus-within:border-teal-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-teal-100">
                <User
                  size={18}
                  className="text-slate-400"
                />

                <input
                  value={form.username}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      username: e.target.value,
                    })
                  }
                  placeholder="Enter username"
                  className="w-full bg-transparent px-3 text-sm font-semibold outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-700">
                Password
              </label>

              <div className="flex h-12 items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 transition focus-within:border-teal-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-teal-100">
                <Lock
                  size={18}
                  className="text-slate-400"
                />

                <input
                  type="password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      password: e.target.value,
                    })
                  }
                  placeholder="Enter password"
                  className="w-full bg-transparent px-3 text-sm font-semibold outline-none placeholder:text-slate-400"
                />
              </div>
            </div>
          </div>

          <button className="mt-7 h-12 w-full rounded-2xl bg-slate-950 text-sm font-black text-white transition hover:bg-teal-700">
            {mode === "login" ? "Login" : "Register"}
          </button>

          <button
            type="button"
            onClick={switchMode}
            className="mt-5 w-full text-sm font-black text-teal-700 hover:underline"
          >
            {mode === "login"
              ? "No account? Create one"
              : "Already have account? Login"}
          </button>
        </form>
      </section>
    </main>
  );
}