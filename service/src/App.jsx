import Navbar from "./components/Navbar";
import ServiceCard from "./components/ServiceCard";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div>
      <Navbar />

      {/* Hero section */}
      <section className="bg-gray-100 py-20 text-center px-4">
        <h2 className="text-4xl font-bold mb-4">
          صيانة جميع الأجهزة المنزلية بجدة
        </h2>
        <p className="text-gray-600 mb-6">
          غسالات • مكيفات • ثلاجات • أفران
        </p>
        <a
          href="tel:+966500000000"
          className="bg-primary text-white px-6 py-3 rounded-xl"
        >
          اتصل الآن
        </a>
      </section>

      {/* About Us */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-6">
            من نحن | About Us
          </h3>

          <p className="text-gray-600 leading-8 text-lg">
            نحن شركة متخصصة في صيانة وإصلاح جميع الأجهزة المنزلية وأنظمة التبريد
            والتكييف في جدة. نقدم خدمات عالية الجودة تشمل الصيانة الميكانيكية،
            إصلاح المكيفات، الثلاجات، الغسالات، وغرف التبريد باستخدام أحدث المعدات
            وعلى يد فنيين محترفين. نلتزم بالدقة، السرعة، وجودة العمل لضمان رضا
            عملائنا الكامل.
            <br />
            <span className="block mt-4">
              We provide professional home appliance, refrigeration, and air
              conditioning maintenance services with a strong focus on quality,
              reliability, and customer satisfaction.
            </span>
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-10">
            خدماتنا | Our Services
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            <ServiceCard
              image="/images/washing.png"
              title="صيانة الغسالات | Washing Machine Repair"
              desc="إصلاح جميع أنواع الغسالات باستخدام أحدث الأدوات"
            />

            <ServiceCard
              image="/images/aircondition.png"
              title="خدمات التكييف والتبريد | AC & Cooling Services"
              desc="صيانة وإصلاح المكيفات للحصول على أفضل تبريد"
            />

            <ServiceCard
              image="/images/refrigerator.jpg"
              title="صيانة الثلاجات | Refrigerator Repair"
              desc="حل مشاكل التبريد وتسريب الغاز بكفاءة عالية"
            />

            <ServiceCard
              image="/images/comprehensie.png"
              title="خدمات ميكانيكية شاملة | Mechanical Services"
              desc="صيانة وإصلاح الأنظمة الميكانيكية المتكاملة"
            />

            <ServiceCard
              image="/images/coldroom.png"
              title="غرف التبريد | Cold Rooms Maintenance"
              desc="صيانة وإصلاح غرف التبريد والتجميد"
            />

            <ServiceCard
              image="/images/home.png"
              title="صيانة أجهزة منزلية | Home Appliances"
              desc="خدمة جميع الماركات (Gree, LG, Midea, Super General)"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
