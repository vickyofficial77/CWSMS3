import { useEffect, useState } from "react";
import { Package, Plus, Trash2 } from "lucide-react";
import FormInput from "../components/FormInput";
import Table from "../components/Table";
import {
  createPackage,
  deletePackage,
  getPackages,
} from "../api/packageApi";
import toast from "react-hot-toast";

export default function Packages() {
  const [packages, setPackages] = useState([]);

  const [form, setForm] = useState({
    PackageName: "",
    PackageDescription: "",
    PackagePrice: "",
  });

  const loadPackages = async () => {
    try {
      const res = await getPackages();

      setPackages(res.data);
    } catch {
      toast.error("Failed to load packages.");
    }
  };

  useEffect(() => {
    loadPackages();
  }, []);

  const submitPackage = async (e) => {
    e.preventDefault();

    toast.dismiss();

    try {
      await createPackage(form);

      setForm({
        PackageName: "",
        PackageDescription: "",
        PackagePrice: "",
      });

      toast.success("Package saved successfully.");

      loadPackages();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to save package."
      );
    }
  };

  const removePackage = async (id) => {
    if (!window.confirm("Delete this package?")) return;

    toast.dismiss();

    try {
      await deletePackage(id);

      toast.success("Package deleted successfully.");

      loadPackages();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to delete package. Delete related services/payments first."
      );
    }
  };

  return (
    <div>
      <section className="flex flex-col justify-between gap-5 rounded-[32px] bg-slate-950 p-7 text-white shadow-[0_25px_70px_rgba(15,23,42,0.16)] md:flex-row md:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-wide text-teal-200">
            <Package size={15} />
            Washing Packages
          </div>

          <h1 className="mt-5 text-3xl font-black tracking-tight md:text-4xl">
            Packages
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
            Create, view and delete washing service packages.
          </p>
        </div>

        <div className="rounded-3xl bg-white/10 px-5 py-4">
          <p className="text-xs font-bold text-slate-300">
            Total Packages
          </p>

          <p className="mt-1 text-3xl font-black">
            {packages.length}
          </p>
        </div>
      </section>

      <form
        onSubmit={submitPackage}
        className="mt-7 rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)]"
      >
        <div className="mb-6">
          <h2 className="text-lg font-black text-slate-950">
            New Package
          </h2>

          <p className="mt-1 text-sm font-medium text-slate-500">
            Add package name, description and price.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <FormInput
            label="Package Name"
            value={form.PackageName}
            onChange={(e) =>
              setForm({
                ...form,
                PackageName: e.target.value,
              })
            }
            placeholder="Basic wash"
          />

          <FormInput
            label="Description"
            value={form.PackageDescription}
            onChange={(e) =>
              setForm({
                ...form,
                PackageDescription: e.target.value,
              })
            }
            placeholder="Exterior hand wash"
          />

          <FormInput
            label="Price"
            type="number"
            value={form.PackagePrice}
            onChange={(e) =>
              setForm({
                ...form,
                PackagePrice: e.target.value,
              })
            }
            placeholder="5000"
          />
        </div>

        <button className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 text-sm font-black text-white transition hover:bg-teal-700">
          <Plus size={18} />
          Save Package
        </button>
      </form>

      <div className="mt-8">
        <Table
          columns={[
            {
              key: "PackageNumber",
              label: "No",
            },
            {
              key: "PackageName",
              label: "Name",
            },
            {
              key: "PackageDescription",
              label: "Description",
            },
            {
              key: "PackagePrice",
              label: "Price",
            },
          ]}
          data={packages}
          actions={(row) => (
            <button
              onClick={() =>
                removePackage(row.PackageNumber)
              }
              className="rounded-xl bg-red-50 p-2.5 text-red-600 transition hover:bg-red-600 hover:text-white"
            >
              <Trash2 size={16} />
            </button>
          )}
        />
      </div>
    </div>
  );
}