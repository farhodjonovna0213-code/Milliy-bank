import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { expenseData } from "../../data/mockData";
import { formatCurrency } from "../../utils/formatCurrency";
import Card from "../ui/Card";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-lg dark:border-slate-700 dark:bg-slate-800">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="text-sm font-semibold text-rose-500">
        {formatCurrency(payload[0].value)} so'm
      </p>
    </div>
  );
};

export default function ExpenseChart() {
  return (
    <Card>
      <h3 className="mb-1 text-base font-semibold text-slate-800 dark:text-white">Xarajat</h3>
      <p className="mb-4 text-xs text-slate-500">Oylik xarajatlar taqsimoti</p>
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={expenseData.filter((d) => d.summa > 0)} barSize={28}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
            <XAxis dataKey="oy" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 10 }} tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}M`} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(244, 63, 94, 0.08)" }} />
            <Bar dataKey="summa" fill="#f43f5e" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
