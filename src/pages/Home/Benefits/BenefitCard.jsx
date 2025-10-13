import React from "react";

const BenefitCard = ({ benefit }) => {
  const { title, description, img } = benefit;

  return (
    <div className="flex flex-col sm:flex-row items-center bg-white rounded-2xl shadow border p-6 gap-6">
      {/* Left image */}
      <div className="w-40 h-40 flex items-center justify-center">
        <img src={img} alt={title} className="w-full h-full object-contain" />
      </div>

      {/* Right text */}
      <div className="flex-1 text-center sm:text-left">
        <h3 className="text-xl font-bold text-gray-800">{title}</h3>
        <p className="text-gray-600 mt-2">{description}</p>
      </div>
    </div>
  );
};

export default BenefitCard;
