import {
  HiOutlineBolt,
  HiOutlineDevicePhoneMobile,
  HiOutlineShoppingBag,
  HiOutlineBanknotes,
  HiOutlineHome,
} from "react-icons/hi2";
import { transactions } from "../../data/mockData";
import { formatCurrencyFull, formatDate } from "../../utils/formatCurrency";
import Card from "../ui/Card";
import Badge from "../ui/Badge";

const iconMap = {
  utilities: HiOutlineHome,
  salary: HiOutlineBanknotes,
  shopping: HiOutlineShoppingBag,
  mobile: HiOutlineDevicePhoneMobile,
};

export default function TransactionsList() {
  return (
    <Card className="flex flex-col">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-slate-800 dark:text-white">
          Oxirgi tranzaksiyalar
        </h3>
        <button
          type="button"
          className="text-sm font-medium text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400"
        >
          Barchasini ko'rish
        </button>
      </div>

      <ul className="space-y-1">
        {transactions.map((tx) => {
          const Icon = iconMap[tx.icon] || HiOutlineBolt;
          const isIncome = tx.amount > 0;

          return (
            <li
              key={tx.id}
              className="group flex items-center gap-4 rounded-xl p-3 transition-all duration-200 hover:bg-slate-50 dark:hover:bg-slate-800/60"
            >
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${
                  isIncome
                    ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400"
                    : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-slate-800 dark:text-slate-100">
                  {tx.title}
                </p>
                <p className="text-xs text-slate-500">
                  {tx.category} · {formatDate(tx.date)}, {tx.time}
                </p>
              </div>
              <div className="text-right">
                <p
                  className={`text-sm font-semibold ${
                    isIncome
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-slate-800 dark:text-slate-200"
                  }`}
                >
                  {formatCurrencyFull(tx.amount)}
                </p>
                {tx.status === "pending" && (
                  <Badge variant="warning" className="mt-1">
                    Kutilmoqda
                  </Badge>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
