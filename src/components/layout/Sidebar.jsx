import {
  HiOutlineChartBar,
  HiOutlineCreditCard,
  HiOutlineCog6Tooth,
  HiOutlineHome,
  HiOutlineArrowsRightLeft,
  HiOutlineBanknotes,
} from "react-icons/hi2";
import { navItems } from "../../data/mockData";

const iconMap = {
  dashboard: HiOutlineHome,
  cards: HiOutlineCreditCard,
  transactions: HiOutlineArrowsRightLeft,
  analytics: HiOutlineChartBar,
  payments: HiOutlineBanknotes,
  settings: HiOutlineCog6Tooth,
};

export default function Sidebar({ activeNav, onNavChange, isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden
        />
      )}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-full w-64 flex-col border-r border-slate-200/80 bg-white transition-transform duration-300 dark:border-slate-800 dark:bg-slate-950 lg:static lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center gap-3 border-b border-slate-200/80 px-6 py-5 dark:border-slate-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-brand shadow-lg shadow-emerald-500/20">
            <span className="text-lg font-bold text-white">M</span>
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-800 dark:text-white">Milliy Bank</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">Premium banking</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-4 scrollbar-thin">
          {navItems.map((item) => {
            const Icon = iconMap[item.icon];
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavChange(item.id);
                  onClose?.();
                }}
                className={`group flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "gradient-brand text-white shadow-md shadow-emerald-500/25"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/80"
                }`}
              >
                <Icon
                  className={`h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                    isActive ? "text-white" : "text-slate-400 group-hover:text-brand-600"
                  }`}
                />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-200/80 p-4 dark:border-slate-800">
          <div className="rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 p-4 dark:from-emerald-950/40 dark:to-teal-950/40">
            <p className="text-xs font-semibold text-brand-700 dark:text-brand-300">
              Premium xizmat
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              24/7 shaxsiy bankir yordami
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
