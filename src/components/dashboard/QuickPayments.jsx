import {
  HiOutlineBolt,
  HiOutlineCreditCard,
  HiOutlineDevicePhoneMobile,
  HiOutlineHome,
  HiOutlineQrCode,
  HiOutlineWifi,
  HiOutlineArrowsRightLeft,
} from "react-icons/hi2";
import { quickPayments } from "../../data/mockData";
import Card from "../ui/Card";

const iconMap = {
  utilities: HiOutlineHome,
  mobile: HiOutlineDevicePhoneMobile,
  wifi: HiOutlineWifi,
  transfer: HiOutlineArrowsRightLeft,
  qr: HiOutlineQrCode,
  credit: HiOutlineCreditCard,
};

export default function QuickPayments() {
  return (
    <Card>
      <h3 className="mb-4 text-base font-semibold text-slate-800 dark:text-white">
        Tezkor to'lovlar
      </h3>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
        {quickPayments.map((payment) => {
          const Icon = iconMap[payment.icon] || HiOutlineBolt;
          return (
            <button
              key={payment.id}
              type="button"
              className="group flex flex-col items-center gap-2 rounded-xl p-3 transition-all duration-200 hover:bg-slate-50 dark:hover:bg-slate-800/60"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl ${payment.color} text-white shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <span className="text-center text-xs font-medium text-slate-600 dark:text-slate-400">
                {payment.label}
              </span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
