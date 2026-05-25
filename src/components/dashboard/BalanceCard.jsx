import { HiOutlineArrowTrendingDown, HiOutlineArrowTrendingUp, HiOutlineWallet } from "react-icons/hi2";
import { balance } from "../../data/mockData";
import { formatCurrency } from "../../utils/formatCurrency";
import Card from "../ui/Card";

export default function BalanceCard() {
  const savings = balance.monthlyIncome - balance.monthlyExpense;
  const savingsPercent = ((savings / balance.monthlyIncome) * 100).toFixed(1);

  return (
    <Card className="relative overflow-hidden p-6 sm:p-8">
      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-500/10 blur-3xl" />
      <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-teal-500/10 blur-2xl" />

      <div className="relative">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
          <HiOutlineWallet className="h-5 w-5 text-brand-600 dark:text-brand-400" />
          Umumiy balans
        </div>
        <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {formatCurrency(balance.total)}{" "}
          <span className="text-lg font-medium text-slate-500">so'm</span>
        </p>
        <p className="mt-2 text-sm text-emerald-600 dark:text-emerald-400">
          Bu oy jamg'arma: +{formatCurrency(savings)} so'm ({savingsPercent}%)
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="group flex items-center gap-4 rounded-xl border border-emerald-200/60 bg-emerald-50/80 p-4 transition-all duration-300 hover:border-emerald-300 hover:shadow-md dark:border-emerald-800/40 dark:bg-emerald-950/30">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 transition-transform duration-300 group-hover:scale-110">
              <HiOutlineArrowTrendingUp className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Oylik tushum</p>
              <p className="text-lg font-bold text-emerald-700 dark:text-emerald-300">
                +{formatCurrency(balance.monthlyIncome)} so'm
              </p>
            </div>
          </div>

          <div className="group flex items-center gap-4 rounded-xl border border-rose-200/60 bg-rose-50/80 p-4 transition-all duration-300 hover:border-rose-300 hover:shadow-md dark:border-rose-800/40 dark:bg-rose-950/30">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-500 text-white shadow-lg shadow-rose-500/30 transition-transform duration-300 group-hover:scale-110">
              <HiOutlineArrowTrendingDown className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Oylik xarajat</p>
              <p className="text-lg font-bold text-rose-700 dark:text-rose-300">
                -{formatCurrency(balance.monthlyExpense)} so'm
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
