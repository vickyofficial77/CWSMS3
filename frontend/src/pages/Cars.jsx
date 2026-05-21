import { useEffect, useState } from "react";
import { CarFront, Plus, Trash2 } from "lucide-react";
import FormInput from "../components/FormInput";
import Table from "../components/Table";
import {
  createCar,
  deleteCar,
  getCars,
} from "../api/carApi";
import toast from "react-hot-toast";

export default function Cars() {
  const [cars, setCars] = useState([]);

  const [form, setForm] = useState({
    PlateNumber: "",
    CarType: "",
    CarSize: "",
    DriverName: "",
    PhoneNumber: "",
  });

  const loadCars = async () => {
    try {
      const res = await getCars();

      setCars(res.data);
    } catch {
      toast.error("Failed to load cars.");
    }
  };

  useEffect(() => {
    loadCars();
  }, []);

  const submitCar = async (e) => {
    e.preventDefault();

    toast.dismiss();

    try {
      await createCar(form);

      setForm({
        PlateNumber: "",
        CarType: "",
        CarSize: "",
        DriverName: "",
        PhoneNumber: "",
      });

      toast.success("Car saved successfully.");

      loadCars();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to save car."
      );
    }
  };

  const removeCar = async (plateNumber) => {
    if (!window.confirm("Delete this car?")) return;

    toast.dismiss();

    try {
      await deleteCar(plateNumber);

      toast.success("Car deleted successfully.");

      loadCars();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to delete car. Delete related services/payments first."
      );
    }
  };

  return (
    <div>
      <section className="flex flex-col justify-between gap-5 rounded-[32px] bg-slate-950 p-7 text-white shadow-[0_25px_70px_rgba(15,23,42,0.16)] md:flex-row md:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-wide text-teal-200">
            <CarFront size={15} />
            Car Registration
          </div>

          <h1 className="mt-5 text-3xl font-black tracking-tight md:text-4xl">
            Cars
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
            Register, view and delete car records
            professionally.
          </p>
        </div>

        <div className="rounded-3xl bg-white/10 px-5 py-4">
          <p className="text-xs font-bold text-slate-300">
            Total Cars
          </p>

          <p className="mt-1 text-3xl font-black">
            {cars.length}
          </p>
        </div>
      </section>

      <form
        onSubmit={submitCar}
        className="mt-7 rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)]"
      >
        <div className="mb-6">
          <h2 className="text-lg font-black text-slate-950">
            New Car
          </h2>

          <p className="mt-1 text-sm font-medium text-slate-500">
            Fill in car and driver information.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <FormInput
            label="Plate Number"
            value={form.PlateNumber}
            onChange={(e) =>
              setForm({
                ...form,
                PlateNumber: e.target.value,
              })
            }
            placeholder="RAD123A"
          />

          <FormInput
            label="Car Type"
            value={form.CarType}
            onChange={(e) =>
              setForm({
                ...form,
                CarType: e.target.value,
              })
            }
            placeholder="Toyota"
          />

          <FormInput
            label="Car Size"
            value={form.CarSize}
            onChange={(e) =>
              setForm({
                ...form,
                CarSize: e.target.value,
              })
            }
            placeholder="Small / Medium / Large"
          />

          <FormInput
            label="Driver Name"
            value={form.DriverName}
            onChange={(e) =>
              setForm({
                ...form,
                DriverName: e.target.value,
              })
            }
            placeholder="Driver full name"
          />

          <FormInput
            label="Phone Number"
            value={form.PhoneNumber}
            onChange={(e) =>
              setForm({
                ...form,
                PhoneNumber: e.target.value,
              })
            }
            placeholder="0780000000"
          />
        </div>

        <button className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 text-sm font-black text-white transition hover:bg-teal-700">
          <Plus size={18} />
          Save Car
        </button>
      </form>

      <div className="mt-8">
        <Table
          columns={[
            {
              key: "PlateNumber",
              label: "Plate Number",
            },
            {
              key: "CarType",
              label: "Car Type",
            },
            {
              key: "CarSize",
              label: "Car Size",
            },
            {
              key: "DriverName",
              label: "Driver",
            },
            {
              key: "PhoneNumber",
              label: "Phone",
            },
          ]}
          data={cars}
          actions={(row) => (
            <button
              onClick={() =>
                removeCar(row.PlateNumber)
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