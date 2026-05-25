import { HiOutlineArrowTrendingDown, HiOutlineArrowTrendingUp } from "react-icons/hi2";
import { currencyRates } from "../../data/mockData";
import { formatCurrency } from "../../utils/formatCurrency";
import Card from "../ui/Card";

export default function CurrencyRates() {
  return (
    <Card>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-slate-800 dark:text-white">Valyuta kurslari</h3>
        <span className="text-xs text-slate-500">Markaziy bank</span>
      </div>

      <ul className="space-y-2">
        {currencyRates.map((rate) => (
          <li
            key={rate.code}
            className="group flex items-center justify-between rounded-xl border border-transparent p-3 transition-all duration-200 hover:border-slate-200 hover:bg-slate-50 dark:hover:border-slate-700 dark:hover:bg-slate-800/50"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-xs font-bold text-slate-700 transition-transform duration-200 group-hover:scale-105 dark:bg-slate-800 dark:text-slate-200">
                {rate.code}
              </div>
              <div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{rate.name}</p>
                <p className="text-xs text-slate-500">{rate.code}/UZS</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-slate-800 dark:text-white">
                {formatCurrency(rate.rate)} so'm
              </p>
              <p
                className={`flex items-center justify-end gap-0.5 text-xs font-medium ${
                  rate.trend === "up"
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-rose-600 dark:text-rose-400"
                }`}
              >
                {rate.trend === "up" ? (
                  <HiOutlineArrowTrendingUp className="h-3.5 w-3.5" />
                ) : (
                  <HiOutlineArrowTrendingDown className="h-3.5 w-3.5" />
                )}
                {rate.change > 0 ? "+" : ""}
                {rate.change}%
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
