import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-green-500 text-white">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">

        {/* Website name */}
        <h1 className="text-xl font-bold">
          فني للتبريد والتكييف
        </h1>

        {/* Desktop menu */}
        <ul className="hidden md:flex gap-6 font-semibold items-center">

          <li className="relative group cursor-pointer">
            الخدمات
            <ul className="absolute right-0 hidden group-hover:block bg-white text-gray-800 mt-2 w-56 rounded-lg shadow-lg p-3 space-y-2">
              <li>صيانة الغسالات</li>
              <li>صيانة المكيفات</li>
              <li>صيانة الثلاجات</li>
              <li>غرف التبريد والتجميد</li>
              <li>خدمات ميكانيكية</li>
              <li>صيانة الأجهزة المنزلية</li>
            </ul>
          </li>

          <li className="cursor-pointer">تواصل معنا</li>

          {/* Call button */}
          <a
            href="tel:0558618918"
            className="bg-white text-green-600 px-4 py-2 rounded-lg font-bold"
          >
            📞 0558618918
          </a>
        </ul>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-green-600 px-4 py-4">
          <ul className="flex flex-col gap-4 font-semibold">

            <li className="font-bold">الخدمات</li>
            <ul className="pl-4 space-y-2 text-sm">
              <li>• صيانة الغسالات</li>
              <li>• صيانة المكيفات</li>
              <li>• صيانة الثلاجات</li>
              <li>• غرف التبريد</li>
              <li>• خدمات ميكانيكية</li>
              <li>• أجهزة منزلية</li>
            </ul>

            <li>تواصل معنا</li>

            <a
              href="tel:0558618918"
              className="bg-white text-green-600 text-center py-2 rounded-lg font-bold mt-2"
            >
              📞 اتصل الآن
            </a>
          </ul>
        </div>
      )}
    </nav>
  );
}
