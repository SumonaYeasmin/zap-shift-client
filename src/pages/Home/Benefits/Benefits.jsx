import React from "react";
import BenefitCard from "./BenefitCard";

import traking from "../../../assets/live-tracking.png";
import delivery from "../../../assets/safe-delivery.png";
import call from "../../../assets/safe-delivery.png";

const benefitsData = [
  {
    title: "Live Parcel Tracking",
    description:
      "Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment's journey and get instant status updates for complete peace of mind.",
    img: traking,
  },
  {
    title: "100% Safe Delivery",
    description:
      "We ensure your parcels are handled with the utmost care and delivered securely to their destination. Our reliable process guarantees safe and damage-free delivery every time.",
    img: delivery,
  },
  {
    title: "24/7 Call Center Support",
    description:
      "Our dedicated support team is available around the clock to assist you with any questions, updates, or delivery concerns—anytime you need us.",
    img: call,
  },
];

const Benefits = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-6 p-4">
      {benefitsData.map((benefit, index) => (
        <BenefitCard key={index} benefit={benefit} />
      ))}
    </div>
  );
};

export default Benefits;
