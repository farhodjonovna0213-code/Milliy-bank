import BalanceCard from "../components/dashboard/BalanceCard";
import BankCards from "../components/dashboard/BankCards";
import TransactionsList from "../components/dashboard/TransactionsList";
import IncomeChart from "../components/dashboard/IncomeChart";
import ExpenseChart from "../components/dashboard/ExpenseChart";
import MonthlyStatsChart from "../components/dashboard/MonthlyStatsChart";
import CurrencyRates from "../components/dashboard/CurrencyRates";
import QuickPayments from "../components/dashboard/QuickPayments";
import UserProfile from "../components/dashboard/UserProfile";
import DashboardLayout from "../components/layout/DashboardLayout";
import { user } from "../data/mockData";

export default function Dashboard() {
  const greeting = getGreeting();

  return (
    <DashboardLayout
      title={`${greeting}, ${user.name.split(" ")[0]}!`}
      subtitle="Moliyaviy holatingiz bir ko'rinishda"
    >
      <div className="mx-auto max-w-7xl space-y-6">
        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <BalanceCard />
          </div>
          <div>
            <UserProfile />
          </div>
        </section>

        <QuickPayments />

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <BankCards />
          </div>
          <div>
            <CurrencyRates />
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <IncomeChart />
          <ExpenseChart />
        </section>

        <MonthlyStatsChart />

        <TransactionsList />
      </div>
    </DashboardLayout>
  );
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Xayrli tong";
  if (hour < 18) return "Xayrli kun";
  return "Xayrli kech";
}
