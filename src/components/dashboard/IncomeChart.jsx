import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { incomeData } from "../../data/mockData";
import { formatCurrency } from "../../utils/formatCurrency";
import Card from "../ui/Card";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-lg dark:border-slate-700 dark:bg-slate-800">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="text-sm font-semibold text-emerald-600">
        {formatCurrency(payload[0].value)} so'm
      </p>
    </div>
  );
};

export default function IncomeChart() {
  return (
    <Card>
      <h3 className="mb-1 text-base font-semibold text-slate-800 dark:text-white">Daromad</h3>
      <p className="mb-4 text-xs text-slate-500">Oylik tushum dinamikasi</p>
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={incomeData.filter((d) => d.summa > 0)}>
            <defs>
              <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
            <XAxis dataKey="oy" tick={{ fontSize: 11 }} className="text-slate-500" />
            <YAxis
              tick={{ fontSize: 10 }}
              tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}M`}
              className="text-slate-500"
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="summa"
              stroke="#10b981"
              strokeWidth={2}
              fill="url(#incomeGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
