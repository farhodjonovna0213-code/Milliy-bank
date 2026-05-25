export const user = {
  id: 1,
  name: "Nafisa Suyunboyeva",
  email: "farhodjonovna0213@gmail.com",
  phone: "+998 90 123 45 67",
  avatar: null,
  accountType: "Premium mijoz",
  memberSince: "2022-yil",
  location: "Toshkent, O'zbekiston",
};

export const balance = {
  total: 48_750_000,
  monthlyIncome: 12_400_000,
  monthlyExpense: 7_850_000,
  currency: "UZS",
};

export const bankCards = [
  {
    id: 1,
    type: "visa",
    name: "Milliy Visa",
    number: "4532",
    holder: "NAFISA SUYUNBOYEVA",
    expiry: "09/28",
    balance: 28_500_000,
    gradient: "from-emerald-600 via-teal-600 to-cyan-700",
    isDefault: true,
  },
  {
    id: 2,
    type: "mastercard",
    name: "Premium Mastercard",
    number: "8821",
    holder: "NAFISA SUYUNBOYEVA",
    expiry: "03/27",
    balance: 15_200_000,
    gradient: "from-slate-700 via-slate-800 to-slate-900",
    isDefault: false,
  },
  {
    id: 3,
    type: "uzcard",
    name: "Uzcard Humo",
    number: "6614",
    holder: "NAFISA SUYUNBOYEVA",
    expiry: "12/29",
    balance: 5_050_000,
    gradient: "from-violet-600 via-purple-600 to-indigo-700",
    isDefault: false,
  },
];

export const transactions = [
  {
    id: 1,
    title: "Payme — Kommunal to'lov",
    category: "Kommunal",
    amount: -185_000,
    date: "2026-05-25",
    time: "14:32",
    icon: "utilities",
    status: "completed",
  },
  {
    id: 2,
    title: "Ish haqi tushumi",
    category: "Daromad",
    amount: 8_500_000,
    date: "2026-05-24",
    time: "09:00",
    icon: "salary",
    status: "completed",
  },
  {
    id: 3,
    title: "Korzinka — Oziq-ovqat",
    category: "Savdo",
    amount: -342_500,
    date: "2026-05-23",
    time: "18:45",
    icon: "shopping",
    status: "completed",
  },
  {
    id: 4,
    title: "Click — Mobil aloqa",
    category: "Aloqa",
    amount: -65_000,
    date: "2026-05-22",
    time: "11:20",
    icon: "mobile",
    status: "completed",
  },
  {
    id: 5,
    title: "Uzum Market",
    category: "Onlayn xarid",
    amount: -890_000,
    date: "2026-05-21",
    time: "16:08",
    icon: "shopping",
    status: "pending",
  },
  {
    id: 6,
    title: "Freelance loyiha",
    category: "Daromad",
    amount: 3_200_000,
    date: "2026-05-20",
    time: "13:15",
    icon: "salary",
    status: "completed",
  },
];

export const incomeData = [
  { oy: "Yan", summa: 9_200_000 },
  { oy: "Fev", summa: 10_100_000 },
  { oy: "Mar", summa: 11_500_000 },
  { oy: "Apr", summa: 10_800_000 },
  { oy: "May", summa: 12_400_000 },
  { oy: "Iyn", summa: 0 },
];

export const expenseData = [
  { oy: "Yan", summa: 6_100_000 },
  { oy: "Fev", summa: 5_800_000 },
  { oy: "Mar", summa: 7_200_000 },
  { oy: "Apr", summa: 6_900_000 },
  { oy: "May", summa: 7_850_000 },
  { oy: "Iyn", summa: 0 },
];

export const monthlyStats = [
  { oy: "Yan", daromad: 9_200_000, xarajat: 6_100_000 },
  { oy: "Fev", daromad: 10_100_000, xarajat: 5_800_000 },
  { oy: "Mar", daromad: 11_500_000, xarajat: 7_200_000 },
  { oy: "Apr", daromad: 10_800_000, xarajat: 6_900_000 },
  { oy: "May", daromad: 12_400_000, xarajat: 7_850_000 },
];

export const currencyRates = [
  { code: "USD", name: "AQSH dollari", rate: 12_650, change: 0.12, trend: "up" },
  { code: "EUR", name: "Yevro", rate: 13_720, change: -0.08, trend: "down" },
  { code: "RUB", name: "Rossiya rubli", rate: 138, change: 0.45, trend: "up" },
  { code: "CNY", name: "Xitoy yuani", rate: 1_745, change: 0.02, trend: "up" },
  { code: "KZT", name: "Qozog'iston tengesi", rate: 28, change: -0.15, trend: "down" },
];

export const quickPayments = [
  { id: 1, label: "Kommunal", icon: "utilities", color: "bg-blue-500" },
  { id: 2, label: "Mobil", icon: "mobile", color: "bg-violet-500" },
  { id: 3, label: "Internet", icon: "wifi", color: "bg-cyan-500" },
  { id: 4, label: "O'tkazma", icon: "transfer", color: "bg-emerald-500" },
  { id: 5, label: "QR to'lov", icon: "qr", color: "bg-amber-500" },
  { id: 6, label: "Kredit", icon: "credit", color: "bg-rose-500" },
];

export const navItems = [
  { id: "dashboard", label: "Bosh sahifa", icon: "dashboard" },
  { id: "cards", label: "Kartalar", icon: "cards" },
  { id: "transactions", label: "Tranzaksiyalar", icon: "transactions" },
  { id: "analytics", label: "Tahlil", icon: "analytics" },
  { id: "payments", label: "To'lovlar", icon: "payments" },
  { id: "settings", label: "Sozlamalar", icon: "settings" },
];
