import { useEffect, useState } from "react";
import { Eye, EyeOff, Lock, Trash2, UserRound } from "lucide-react";
import { changePassword, deleteAccount, getProfile } from "../api/authApi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Settings() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showDeletePassword, setShowDeletePassword] = useState(false);

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
  });

  const [deleteForm, setDeleteForm] = useState({
    password: "",
  });

  const loadProfile = async () => {
    try {
      const storedUser = JSON.parse(localStorage.getItem("user"));

      if (!storedUser?.userId) {
        toast.error("Please login again.");
        navigate("/");
        return;
      }

      const res = await getProfile(storedUser.userId);
      setProfile(res.data);
    } catch {
      toast.error("Failed to load profile.");
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const submitPasswordChange = async (e) => {
    e.preventDefault();

    toast.dismiss();

    try {
      const storedUser = JSON.parse(localStorage.getItem("user"));

      if (!storedUser?.userId) {
        toast.error("Please login again.");
        navigate("/");
        return;
      }

      const res = await changePassword(storedUser.userId, passwordForm);

      toast.success(res.data.message);

      setPasswordForm({
        currentPassword: "",
        newPassword: "",
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to change password."
      );
    }
  };

  const submitDeleteAccount = async (e) => {
  e.preventDefault();

  toast.dismiss();

  if (!window.confirm("Are you sure you want to delete your account?")) {
    return;
  }

  try {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser?.userId) {
      toast.error("Please login again.");
      navigate("/");
      return;
    }

    const res = await deleteAccount(
      storedUser.userId,
      deleteForm
    );

    toast.success(
      res.data.message || "Account deleted successfully."
    );

    localStorage.removeItem("user");

    navigate("/");
  } catch (error) {
    console.log("DELETE ACCOUNT ERROR:", error);

    toast.error(
      error.response?.data?.message ||
        error.message ||
        "Failed to delete account."
    );
  }
};

  return (
    <div>
      <section className="rounded-[32px] bg-slate-950 p-7 text-white shadow-[0_25px_70px_rgba(15,23,42,0.16)]">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-wide text-teal-200">
          <UserRound size={15} />
          Account Settings
        </div>

        <h1 className="mt-5 text-3xl font-black tracking-tight md:text-4xl">
          Settings
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
          View your profile, change password, or delete your account securely.
        </p>
      </section>

      <div className="mt-7 grid gap-6 xl:grid-cols-2">
        <section className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
          <h2 className="text-xl font-black text-slate-950">Profile</h2>

          <p className="mt-1 text-sm font-medium text-slate-500">
            These are the names and username you used to open your account.
          </p>

          <div className="mt-6 space-y-4">
            <ProfileRow label="First Name" value={profile?.firstName || "-"} />

            <ProfileRow label="Last Name" value={profile?.lastName || "-"} />

            <ProfileRow label="Username" value={profile?.username || "-"} />

            <ProfileRow
              label="Password"
              value="Hidden for security. Passwords are encrypted."
            />
          </div>
        </section>

        <section className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
              <Lock size={22} />
            </div>

            <div>
              <h2 className="text-xl font-black text-slate-950">
                Change Password
              </h2>

              <p className="text-sm font-medium text-slate-500">
                Enter current password before setting a new one.
              </p>
            </div>
          </div>

          <form onSubmit={submitPasswordChange} className="mt-6 space-y-5">
            <PasswordInput
              label="Current Password"
              value={passwordForm.currentPassword}
              show={showCurrent}
              onToggle={() => setShowCurrent(!showCurrent)}
              onChange={(e) =>
                setPasswordForm({
                  ...passwordForm,
                  currentPassword: e.target.value,
                })
              }
            />

            <PasswordInput
              label="New Password"
              value={passwordForm.newPassword}
              show={showNew}
              onToggle={() => setShowNew(!showNew)}
              onChange={(e) =>
                setPasswordForm({
                  ...passwordForm,
                  newPassword: e.target.value,
                })
              }
            />

            <button className="w-full rounded-2xl bg-slate-950 px-6 py-3 text-sm font-black text-white transition hover:bg-teal-700">
              Update Password
            </button>
          </form>
        </section>
      </div>

      <section className="mt-6 rounded-[30px] border border-red-100 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <Trash2 size={22} />
          </div>

          <div>
            <h2 className="text-xl font-black text-red-600">
              Delete Account
            </h2>

            <p className="text-sm font-medium text-slate-500">
              Enter your password to permanently delete your account.
            </p>
          </div>
        </div>

        <form
          onSubmit={submitDeleteAccount}
          className="mt-6 max-w-xl space-y-5"
        >
          <PasswordInput
            label="Confirm Password"
            value={deleteForm.password}
            show={showDeletePassword}
            onToggle={() =>
              setShowDeletePassword(!showDeletePassword)
            }
            onChange={(e) =>
              setDeleteForm({
                ...deleteForm,
                password: e.target.value,
              })
            }
          />

          <button className="rounded-2xl bg-red-600 px-6 py-3 text-sm font-black text-white transition hover:bg-red-700">
            Delete My Account
          </button>
        </form>
      </section>
    </div>
  );
}

function ProfileRow({ label, value }) {
  return (
    <div className="rounded-2xl bg-slate-50 px-5 py-4">
      <p className="text-xs font-black uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <p className="mt-1 text-sm font-black text-slate-900">
        {value}
      </p>
    </div>
  );
}

function PasswordInput({
  label,
  value,
  onChange,
  show,
  onToggle,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-black text-slate-700">
        {label}
      </label>

      <div className="flex h-12 items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 transition focus-within:border-teal-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-teal-100">
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={onChange}
          className="w-full bg-transparent text-sm font-semibold outline-none"
          required
        />

        <button
          type="button"
          onClick={onToggle}
          className="text-slate-400"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
}