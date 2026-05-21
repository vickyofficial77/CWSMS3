import { useEffect, useState } from "react";
import { Car, Package, ClipboardList, CreditCard } from "lucide-react";
import { getCars } from "../api/carApi";
import { getPackages } from "../api/packageApi";
import { getServices } from "../api/serviceApi";
import { getPayments } from "../api/paymentApi";

export default function Dashboard() {
  const [stats, setStats] = useState({
    cars: 0,
    packages: 0,
    services: 0,
    payments: 0,
    totalMoney: 0,
  });

  const loadStats = async () => {
    const [carsRes, packagesRes, servicesRes, paymentsRes] = await Promise.all([
      getCars(),
      getPackages(),
      getServices(),
      getPayments(),
    ]);

    const totalMoney = paymentsRes.data.reduce(
      (sum, item) => sum + Number(item.AmountPaid || 0),
      0
    );

    setStats({
      cars: carsRes.data.length,
      packages: packagesRes.data.length,
      services: servicesRes.data.length,
      payments: paymentsRes.data.length,
      totalMoney,
    });
  };

  useEffect(() => {
    loadStats();
    const interval = setInterval(loadStats, 3000);
    return () => clearInterval(interval);
  }, []);

  const cards = [
    { title: "Cars", value: stats.cars, icon: Car },
    { title: "Packages", value: stats.packages, icon: Package },
    { title: "Services", value: stats.services, icon: ClipboardList },
    { title: "Payments", value: stats.payments, icon: CreditCard },
  ];

  return (
    <div className="space-y-8">
      <section className="rounded-[32px] bg-slate-950 p-8 text-white">
        <p className="text-sm font-bold text-teal-300">Real-time Dashboard</p>
        <h1 className="mt-3 text-3xl font-black md:text-5xl">
          Car Wash Management System
        </h1>
        <p className="mt-4 max-w-2xl text-slate-300">
          Monitor cars, packages, services, payments and total income live.
        </p>

        <div className="mt-7 rounded-3xl bg-white/10 p-5">
          <p className="text-sm text-slate-300">Total Income</p>
          <h2 className="mt-1 text-4xl font-black">
            {stats.totalMoney.toLocaleString()} RWF
          </h2>
        </div>
      </section>

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                <Icon size={24} />
              </div>
              <h3 className="mt-5 text-sm font-bold text-slate-500">
                {item.title}
              </h3>
              <p className="mt-1 text-3xl font-black text-slate-950">
                {item.value}
              </p>
            </div>
          );
        })}
      </section>
    </div>
  );
}