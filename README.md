# Milliy Bank — Premium Banking Dashboard

Zamonaviy premium banking boshqaruv paneli. Barcha matnlar o'zbek tilida.

## Texnologiyalar

- React 19
- Tailwind CSS 4
- Recharts
- React Icons
- Vite

## Ishga tushirish

```bash
npm install
npm run dev
```

Brauzerda: [http://localhost:5173](http://localhost:5173)

## Loyiha tuzilmasi

```
src/
├── components/
│   ├── dashboard/    # Dashboard bloklari
│   ├── layout/       # Sidebar, Header, Layout
│   └── ui/           # Qayta ishlatiladigan UI
├── context/          # Dark mode (ThemeContext)
├── data/             # Fake API ma'lumotlari
├── pages/            # Sahifalar
└── utils/            # Formatlash yordamchilari
```

## Imkoniyatlar

- Umumiy balans, oylik tushum va xarajat
- Bank kartalari UI (Visa, Mastercard, Uzcard)
- Oxirgi tranzaksiyalar
- Daromad, xarajat va oylik statistika grafikalari
- Valyuta kurslari
- Tezkor to'lovlar
- Foydalanuvchi profili
- Dark / Light mode
- Responsive dizayn
- Hover animatsiyalar
