import React from 'react';

const MyMapComponent = ({ lat, lng, label }) => {
  return (
    <div className="w-full max-w-5xl mx-auto p-4 bg-white rounded-lg shadow-md mt-6">
      <h2 className="text-xl font-bold mb-4 text-[#002570]">{label || "Our Location"}</h2>
      <div className="w-full h-[440px] md:h-[500px] rounded-lg overflow-hidden">
        <iframe
          title="Google Map"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          src={`https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`}
          className="w-full h-full"
        ></iframe>
      </div>
    </div>
  );
};

export default MyMapComponent;
