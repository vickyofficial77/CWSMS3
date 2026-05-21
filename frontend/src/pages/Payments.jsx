import { useEffect, useState } from "react";
import { CreditCard, Plus } from "lucide-react";
import Table from "../components/Table";
import { createPayment, getPayments } from "../api/paymentApi";
import { getServices } from "../api/serviceApi";
import toast from "react-hot-toast";

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [services, setServices] = useState([]);

  const [form, setForm] = useState({
    AmountPaid: "",
    PaymentDate: "",
    RecordNumber: "",
  });

  const loadData = async () => {
    try {
      const [paymentsRes, servicesRes] = await Promise.all([
        getPayments(),
        getServices(),
      ]);

      setPayments(paymentsRes.data);
      setServices(servicesRes.data);
    } catch {
      toast.error("Failed to load payment data.");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleServiceChange = (recordNumber) => {
    const selectedService = services.find(
      (service) => String(service.RecordNumber) === String(recordNumber)
    );

    setForm({
      ...form,
      RecordNumber: recordNumber,
      AmountPaid: selectedService
        ? selectedService.PackagePrice
        : "",
    });
  };

  const submitPayment = async (e) => {
    e.preventDefault();

    toast.dismiss();

    try {
      await createPayment(form);

      setForm({
        AmountPaid: "",
        PaymentDate: "",
        RecordNumber: "",
      });

      toast.success("Payment saved successfully.");

      loadData();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to save payment."
      );
    }
  };

  return (
    <div>
      <section className="flex flex-col justify-between gap-5 rounded-[32px] bg-slate-950 p-7 text-white shadow-[0_25px_70px_rgba(15,23,42,0.16)] md:flex-row md:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-wide text-teal-200">
            <CreditCard size={15} />
            Payment Records
          </div>

          <h1 className="mt-5 text-3xl font-black tracking-tight md:text-4xl">
            Payments
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
            Select a service record and the amount will be filled
            automatically.
          </p>
        </div>

        <div className="rounded-3xl bg-white/10 px-5 py-4">
          <p className="text-xs font-bold text-slate-300">
            Total Payments
          </p>

          <p className="mt-1 text-3xl font-black">
            {payments.length}
          </p>
        </div>
      </section>

      <form
        onSubmit={submitPayment}
        className="mt-7 rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)]"
      >
        <div className="mb-6">
          <h2 className="text-lg font-black text-slate-950">
            New Payment
          </h2>

          <p className="mt-1 text-sm font-medium text-slate-500">
            Amount paid is automatically taken from package
            price.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <div>
            <label className="mb-2 block text-[13px] font-bold text-slate-700">
              Service Record
            </label>

            <select
              value={form.RecordNumber}
              onChange={(e) =>
                handleServiceChange(e.target.value)
              }
              className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium outline-none focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-100"
              required
            >
              <option value="">Select service</option>

              {services.map((service) => (
                <option
                  key={service.RecordNumber}
                  value={service.RecordNumber}
                >
                  #{service.RecordNumber} -{" "}
                  {service.PlateNumber} -{" "}
                  {service.PackageName} -{" "}
                  {service.PackagePrice} RWF
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-[13px] font-bold text-slate-700">
              Amount Paid
            </label>

            <input
              type="number"
              value={form.AmountPaid}
              readOnly
              className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-100 px-4 text-sm font-bold text-slate-700 outline-none"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-[13px] font-bold text-slate-700">
              Payment Date
            </label>

            <input
              type="date"
              value={form.PaymentDate}
              onChange={(e) =>
                setForm({
                  ...form,
                  PaymentDate: e.target.value,
                })
              }
              className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium outline-none focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-100"
              required
            />
          </div>
        </div>

        <button className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 text-sm font-black text-white transition hover:bg-teal-700">
          <Plus size={18} />
          Save Payment
        </button>
      </form>

      <div className="mt-8">
        <Table
          columns={[
            {
              key: "PaymentNumber",
              label: "Payment No",
            },
            {
              key: "RecordNumber",
              label: "Record No",
            },
            {
              key: "PlateNumber",
              label: "Plate",
            },
            {
              key: "DriverName",
              label: "Driver",
            },
            {
              key: "PackageName",
              label: "Package",
            },
            {
              key: "AmountPaid",
              label: "Amount Paid",
            },
            {
              key: "PaymentDate",
              label: "Payment Date",
            },
          ]}
          data={payments}
        />
      </div>
    </div>
  );
}