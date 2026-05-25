import {
  HiOutlineEnvelope,
  HiOutlineMapPin,
  HiOutlinePhone,
  HiOutlineShieldCheck,
} from "react-icons/hi2";
import { user } from "../../data/mockData";
import Card from "../ui/Card";
import Avatar from "../ui/Avatar";
import Badge from "../ui/Badge";

export default function UserProfile() {
  return (
    <Card className="text-center sm:text-left">
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
        <Avatar name={user.name} size="xl" className="shadow-lg shadow-brand-500/25" />
        <div className="flex-1">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:items-start">
            <div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">{user.name}</h3>
              <p className="text-sm text-slate-500">{user.email}</p>
            </div>
            <Badge variant="success" className="sm:ml-auto">
              {user.accountType}
            </Badge>
          </div>

          <ul className="mt-4 space-y-2.5">
            <li className="flex items-center justify-center gap-2 text-sm text-slate-600 sm:justify-start dark:text-slate-400">
              <HiOutlinePhone className="h-4 w-4 shrink-0 text-brand-600" />
              {user.phone}
            </li>
            <li className="flex items-center justify-center gap-2 text-sm text-slate-600 sm:justify-start dark:text-slate-400">
              <HiOutlineEnvelope className="h-4 w-4 shrink-0 text-brand-600" />
              {user.email}
            </li>
            <li className="flex items-center justify-center gap-2 text-sm text-slate-600 sm:justify-start dark:text-slate-400">
              <HiOutlineMapPin className="h-4 w-4 shrink-0 text-brand-600" />
              {user.location}
            </li>
            <li className="flex items-center justify-center gap-2 text-sm text-slate-600 sm:justify-start dark:text-slate-400">
              <HiOutlineShieldCheck className="h-4 w-4 shrink-0 text-brand-600" />
              Mijoz {user.memberSince}dan beri
            </li>
          </ul>

          <button
            type="button"
            className="mt-5 w-full rounded-xl gradient-brand px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-500/25 transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/30 sm:w-auto"
          >
            Profilni tahrirlash
          </button>
        </div>
      </div>
    </Card>
  );
}
