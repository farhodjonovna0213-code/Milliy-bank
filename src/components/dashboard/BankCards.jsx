import { useState } from "react";
import { SiMastercard, SiVisa } from "react-icons/si";
import { HiOutlineWifi } from "react-icons/hi2";
import { bankCards } from "../../data/mockData";
import { formatCurrency } from "../../utils/formatCurrency";
import Card from "../ui/Card";
import Badge from "../ui/Badge";

function CardBrand({ type }) {
  if (type === "visa") return <SiVisa className="h-8 w-auto text-white" />;
  if (type === "mastercard") return <SiMastercard className="h-8 w-auto text-white" />;
  return (
    <span className="rounded bg-white/20 px-2 py-0.5 text-xs font-bold text-white">UZCARD</span>
  );
}

export default function BankCards() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = bankCards[activeIndex];

  return (
    <Card>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-slate-800 dark:text-white">Bank kartalari</h3>
        <button
          type="button"
          className="text-sm font-medium text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400"
        >
          + Yangi karta
        </button>
      </div>

      <div
        className={`relative mb-4 aspect-[1.586/1] max-h-52 overflow-hidden rounded-2xl bg-gradient-to-br ${active.gradient} p-6 text-white shadow-xl transition-all duration-500`}
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.05%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-white/70">{active.name}</p>
              {active.isDefault && (
                <Badge variant="success" className="mt-1 !bg-white/20 !text-white">
                  Asosiy
                </Badge>
              )}
            </div>
            <CardBrand type={active.type} />
          </div>
          <div>
            <p className="font-mono text-xl tracking-[0.2em] sm:text-2xl">
              •••• •••• •••• {active.number}
            </p>
            <div className="mt-4 flex items-end justify-between">
              <div>
                <p className="text-[10px] uppercase text-white/60">Egasi</p>
                <p className="text-sm font-medium tracking-wide">{active.holder}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase text-white/60">Amal qiladi</p>
                <p className="text-sm font-medium">{active.expiry}</p>
              </div>
              <HiOutlineWifi className="h-6 w-6 rotate-90 text-white/80" />
            </div>
          </div>
        </div>
      </div>

      <p className="mb-4 text-center text-sm text-slate-500">
        Karta balansi:{" "}
        <span className="font-semibold text-slate-800 dark:text-white">
          {formatCurrency(active.balance)} so'm
        </span>
      </p>

      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
        {bankCards.map((card, index) => (
          <button
            key={card.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`shrink-0 rounded-xl px-4 py-2 text-xs font-medium transition-all duration-200 ${
              index === activeIndex
                ? "gradient-brand text-white shadow-md"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            •••• {card.number}
          </button>
        ))}
      </div>
    </Card>
  );
}
