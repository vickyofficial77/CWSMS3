import { useEffect, useState } from "react";
import { ClipboardList, Edit, Plus, Trash2, X } from "lucide-react";
import Table from "../components/Table";
import { getCars } from "../api/carApi";
import { getPackages } from "../api/packageApi";
import {
  createService,
  deleteService,
  getServices,
  updateService,
} from "../api/serviceApi";
import toast from "react-hot-toast";

export default function Services() {
  const [cars, setCars] = useState([]);
  const [packages, setPackages] = useState([]);
  const [services, setServices] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    ServiceDate: "",
    PlateNumber: "",
    PackageNumber: "",
  });

  const loadData = async () => {
    try {
      const [carsRes, packagesRes, servicesRes] = await Promise.all([
        getCars(),
        getPackages(),
        getServices(),
      ]);

      setCars(carsRes.data);
      setPackages(packagesRes.data);
      setServices(servicesRes.data);
    } catch {
      toast.error("Failed to load service data.");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const resetForm = () => {
    setForm({
      ServiceDate: "",
      PlateNumber: "",
      PackageNumber: "",
    });
    setEditingId(null);
  };

  const submitService = async (e) => {
    e.preventDefault();
    toast.dismiss();

    try {
      if (editingId) {
        await updateService(editingId, form);
        toast.success("Service updated successfully.");
      } else {
        await createService(form);
        toast.success("Service saved successfully.");
      }

      resetForm();
      loadData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to save service.");
    }
  };

  const startEdit = (row) => {
    setEditingId(row.RecordNumber);
    setForm({
      ServiceDate: row.ServiceDate?.slice(0, 10),
      PlateNumber: row.PlateNumber,
      PackageNumber: row.PackageNumber,
    });
  };

  const removeService = async (id) => {
    if (!window.confirm("Delete this service record?")) return;

    toast.dismiss();

    try {
      await deleteService(id);
      toast.success("Service deleted successfully.");
      loadData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete service.");
    }
  };

  return (
    <div>
      <section className="flex flex-col justify-between gap-5 rounded-[32px] bg-slate-950 p-7 text-white shadow-[0_25px_70px_rgba(15,23,42,0.16)] md:flex-row md:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-wide text-teal-200">
            <ClipboardList size={15} />
            Service Records
          </div>

          <h1 className="mt-5 text-3xl font-black tracking-tight md:text-4xl">
            Service Package
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
            Record which car received which package and manage service records.
          </p>
        </div>

        <div className="rounded-3xl bg-white/10 px-5 py-4">
          <p className="text-xs font-bold text-slate-300">Total Services</p>
          <p className="mt-1 text-3xl font-black">{services.length}</p>
        </div>
      </section>

      <form
        onSubmit={submitService}
        className="mt-7 rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)]"
      >
        <div className="mb-6">
          <h2 className="text-lg font-black text-slate-950">
            {editingId ? "Edit Service Record" : "New Service Record"}
          </h2>
          <p className="mt-1 text-sm font-medium text-slate-500">
            Select service date, car plate number and package.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <div>
            <label className="mb-2 block text-[13px] font-bold text-slate-700">
              Service Date
            </label>
            <input
              type="date"
              value={form.ServiceDate}
              onChange={(e) =>
                setForm({ ...form, ServiceDate: e.target.value })
              }
              className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium outline-none transition focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-100"
              required
            />
          </div>

          <SelectField
            label="Car Plate Number"
            value={form.PlateNumber}
            onChange={(e) => setForm({ ...form, PlateNumber: e.target.value })}
          >
            <option value="">Select car</option>
            {cars.map((car) => (
              <option key={car.PlateNumber} value={car.PlateNumber}>
                {car.PlateNumber} - {car.DriverName}
              </option>
            ))}
          </SelectField>

          <SelectField
            label="Package"
            value={form.PackageNumber}
            onChange={(e) =>
              setForm({ ...form, PackageNumber: e.target.value })
            }
          >
            <option value="">Select package</option>
            {packages.map((pkg) => (
              <option key={pkg.PackageNumber} value={pkg.PackageNumber}>
                {pkg.PackageName} - {pkg.PackagePrice} RWF
              </option>
            ))}
          </SelectField>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 text-sm font-black text-white transition hover:bg-teal-700">
            {editingId ? <Edit size={18} /> : <Plus size={18} />}
            {editingId ? "Update Service" : "Save Service"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-slate-200 px-6 text-sm font-black text-slate-600 transition hover:bg-slate-50"
            >
              <X size={18} />
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="mt-8">
        <Table
          columns={[
            { key: "RecordNumber", label: "Record No" },
            { key: "ServiceDate", label: "Date" },
            { key: "PlateNumber", label: "Plate" },
            { key: "DriverName", label: "Driver" },
            { key: "PackageName", label: "Package" },
            { key: "PackagePrice", label: "Price" },
          ]}
          data={services}
          actions={(row) => (
            <div className="flex gap-2">
              <button
                onClick={() => startEdit(row)}
                className="rounded-xl bg-amber-50 p-2.5 text-amber-600 transition hover:bg-amber-100"
              >
                <Edit size={16} />
              </button>

              <button
                onClick={() => removeService(row.RecordNumber)}
                className="rounded-xl bg-red-50 p-2.5 text-red-600 transition hover:bg-red-100"
              >
                <Trash2 size={16} />
              </button>
            </div>
          )}
        />
      </div>
    </div>
  );
}

function SelectField({ label, value, onChange, children }) {
  return (
    <div>
      <label className="mb-2 block text-[13px] font-bold text-slate-700">
        {label}
      </label>

      <select
        value={value}
        onChange={onChange}
        className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-800 outline-none transition focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-100"
        required
      >
        {children}
      </select>
    </div>
  );
}