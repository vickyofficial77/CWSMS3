import { useEffect, useState } from "react";
import {
  BarChart3,
  CarFront,
  CheckCircle2,
  FileText,
  Loader2,
  Printer,
  Sparkles,
} from "lucide-react";
import { getServices } from "../api/serviceApi";
import { getBill } from "../api/reportApi";
import toast from "react-hot-toast";

export default function Reports() {
  const [services, setServices] = useState([]);
  const [recordNumber, setRecordNumber] = useState("");
  const [bill, setBill] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const loadServices = async () => {
    try {
      const res = await getServices();
      setServices(res.data);
    } catch {
      toast.error("Failed to load service records.");
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const generateBill = async (e) => {
    e.preventDefault();

    toast.dismiss();
    setBill(null);
    setIsGenerating(true);

    try {
      const res = await getBill(recordNumber);

      setTimeout(() => {
        setBill(res.data);
        setIsGenerating(false);
        toast.success("Bill generated successfully.");
      }, 900);
    } catch (error) {
      setIsGenerating(false);
      toast.error(
        error.response?.data?.message || "Failed to generate bill."
      );
    }
  };

  return (
    <div>
      <section className="flex flex-col justify-between gap-5 rounded-[32px] bg-slate-950 p-7 text-white shadow-[0_25px_70px_rgba(15,23,42,0.16)] md:flex-row md:items-center print:hidden">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-wide text-teal-200">
            <BarChart3 size={15} />
            Bill Generator
          </div>

          <h1 className="mt-5 text-3xl font-black tracking-tight md:text-4xl">
            Reports
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
            Generate a premium animated car wash bill for customers.
          </p>
        </div>

        <div className="rounded-3xl bg-white/10 px-5 py-4">
          <p className="text-xs font-bold text-slate-300">Service Records</p>
          <p className="mt-1 text-3xl font-black">{services.length}</p>
        </div>
      </section>

      <form
        onSubmit={generateBill}
        className="mt-7 grid gap-5 rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)] md:grid-cols-[1fr_auto] print:hidden"
      >
        <div>
          <h2 className="text-lg font-black text-slate-950">Generate Bill</h2>

          <p className="mt-1 text-sm font-medium text-slate-500">
            Choose a service record to generate the driver bill.
          </p>

          <select
            value={recordNumber}
            onChange={(e) => setRecordNumber(e.target.value)}
            className="mt-5 h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-800 outline-none transition focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-100"
            required
          >
            <option value="">Choose service record</option>

            {services.map((service) => (
              <option key={service.RecordNumber} value={service.RecordNumber}>
                #{service.RecordNumber} - {service.PlateNumber} -{" "}
                {service.PackageName}
              </option>
            ))}
          </select>
        </div>

        <button
          disabled={isGenerating}
          className="self-end rounded-2xl bg-slate-950 px-6 py-3 text-sm font-black text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isGenerating ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 size={18} className="animate-spin" />
              Generating...
            </span>
          ) : (
            "Generate Bill"
          )}
        </button>
      </form>

      {isGenerating && (
        <section className="mt-8 flex justify-center print:hidden">
          <div className="w-full max-w-2xl animate-pulse rounded-[34px] border border-teal-100 bg-white p-8 shadow-[0_25px_70px_rgba(15,23,42,0.10)]">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-700">
              <Loader2 size={32} className="animate-spin" />
            </div>

            <h2 className="mt-5 text-center text-2xl font-black text-slate-950">
              Preparing your car wash bill...
            </h2>

            <p className="mt-2 text-center text-sm font-medium text-slate-500">
              Please wait while we create a clean customer receipt.
            </p>

            <div className="mt-8 space-y-4">
              <div className="h-14 rounded-2xl bg-slate-100" />
              <div className="h-14 rounded-2xl bg-slate-100" />
              <div className="h-14 rounded-2xl bg-slate-100" />
              <div className="h-24 rounded-[28px] bg-slate-100" />
            </div>
          </div>
        </section>
      )}

      {bill && !isGenerating && (
        <section className="mt-8 flex justify-center">
          <div className="w-full max-w-3xl animate-[billIn_0.55s_ease-out] overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-[0_30px_90px_rgba(15,23,42,0.14)] print:border-0 print:shadow-none">
            <div className="relative overflow-hidden bg-slate-950 px-8 py-8 text-white">
              <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-teal-500/20 blur-2xl" />
              <div className="absolute -bottom-20 -left-20 h-52 w-52 rounded-full bg-emerald-400/20 blur-2xl" />

              <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-wide text-teal-200">
                    <Sparkles size={15} />
                    Premium Receipt
                  </div>

                  <h2 className="mt-5 text-3xl font-black tracking-tight">
                    SmartPark Car Wash Bill
                  </h2>

                  <p className="mt-2 text-sm font-semibold text-slate-300">
                    Official customer service receipt
                  </p>
                </div>

                <div className="flex h-20 w-20 items-center justify-center rounded-[28px] bg-white text-teal-700 shadow-xl">
                  <CarFront size={38} />
                </div>
              </div>
            </div>

            <div className="p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <BillCard label="Plate Number" value={bill.PlateNumber} />
                <BillCard label="Driver Name" value={bill.DriverName} />
                <BillCard label="Phone Number" value={bill.PhoneNumber} />
                <BillCard label="Car Type" value={bill.CarType || "N/A"} />
                <BillCard label="Car Size" value={bill.CarSize || "N/A"} />
                <BillCard label="Package" value={bill.PackageName} />
              </div>

              <div className="mt-5 rounded-[28px] border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs font-black uppercase tracking-wide text-slate-400">
                  Service Description
                </p>
                <p className="mt-2 text-sm font-bold leading-6 text-slate-800">
                  {bill.PackageDescription}
                </p>
              </div>

              <div className="mt-6 rounded-[30px] bg-gradient-to-br from-slate-950 to-slate-800 p-7 text-white">
                <div className="flex items-center justify-between gap-5">
                  <div>
                    <p className="text-sm font-bold text-slate-300">
                      Total Amount
                    </p>

                    <h3 className="mt-2 text-4xl font-black">
                      {Number(bill.PackagePrice || 0).toLocaleString()} RWF
                    </h3>
                  </div>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-500/20 text-teal-200">
                    <CheckCircle2 size={30} />
                  </div>
                </div>
              </div>

              <button
                onClick={() => window.print()}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-teal-700 px-6 py-3 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-teal-800 hover:shadow-xl print:hidden"
              >
                <Printer size={18} />
                Print Bill
              </button>
            </div>

            <style>
              {`
                @keyframes billIn {
                  from {
                    opacity: 0;
                    transform: translateY(28px) scale(0.97);
                  }
                  to {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                  }
                }
              `}
            </style>
          </div>
        </section>
      )}
    </div>
  );
}

function BillCard({ label, value }) {
  return (
    <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_12px_35px_rgba(15,23,42,0.05)]">
      <p className="text-xs font-black uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <p className="mt-2 text-base font-black text-slate-950">{value}</p>
    </div>
  );
}