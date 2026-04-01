export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-8">

        {/* About */}
        <div>
          <h4 className="text-xl font-bold mb-3">
            مركز صيانة الأجهزة
          </h4>
          <p className="text-gray-300">
            خدمات صيانة احترافية لجميع الأجهزة المنزلية وأنظمة التكييف
            والتبريد داخل جدة بجودة عالية وأسعار مناسبة.
          </p>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-xl font-bold mb-3">
            خدماتنا
          </h4>
          <ul className="text-gray-300 space-y-2">
            <li>• صيانة الغسالات</li>
            <li>• صيانة المكيفات</li>
            <li>• صيانة الثلاجات</li>
            <li>• غرف التبريد والتجميد</li>
            <li>• خدمات ميكانيكية شاملة</li>
            <li>• صيانة الأجهزة المنزلية</li>
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h4 className="text-xl font-bold mb-3">
            معلومات التواصل
          </h4>
          <p className="text-gray-300">📞 0558618918</p>
          <p className="text-gray-300">
            📧{" "}
            <a
              href="mailto:Ihtshammuhammad734@gmail.com"
              className="underline"
            >
              Ihtshammuhammad734@gmail.com
            </a>
          </p>
          <p className="text-gray-300">
            📍 جدة – المملكة العربية السعودية
          </p>
          <a
            href="https://www.google.com/maps?q=21.598722,39.188444"
            target="_blank"
            className="text-primary underline block mt-2"
          >
            عرض الموقع على الخريطة
          </a>
        </div>

        {/* WhatsApp */}
        <div>
          <h4 className="text-xl font-bold mb-3">
            واتساب
          </h4>
          <a
            href="https://wa.me/966558618918"
            target="_blank"
            className="inline-block bg-whatsapp text-white px-4 py-2 rounded-lg"
          >
            تواصل عبر واتساب
          </a>
        </div>
      </div>

      <div className="text-center bg-black py-4 text-sm text-gray-400">
        © جميع الحقوق محفوظة – مركز صيانة الأجهزة
      </div>
    </footer>
  );
}
