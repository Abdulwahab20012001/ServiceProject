export default function ServiceCard({ image, title, desc }) {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      
      {/* Service image */}
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover"
      />

      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">
          {title}
        </h3>
        <p className="text-gray-600">
          {desc}
        </p>
      </div>
    </div>
  );
}