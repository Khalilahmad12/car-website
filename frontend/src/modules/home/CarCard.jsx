import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import FuelImage from "../../assets/images/img 2.png";
import CarSilhouette from "../../assets/images/car img.png";
import Gearbox from "../../assets/images/img 1.png";

const GearboxIcon = ({ className = "w-6 h-6 text-[#2f4d7e]" }) => (
   <img
    src={Gearbox}
    alt="Fuel Icon"
    className={className}
  />
);

const FuelIcon = ({ className = "w-6 h-6" }) => (
  <img
    src={FuelImage}
    alt="Fuel Icon"
    className={className}
  />
);

const UserIcon = ({ className = "w-6 h-6 text-[#1f3e78]" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="8" r="4" />
    <path d="M12 14c-4.42 0-8 2.58-8 6v1h16v-1c0-3.42-3.58-6-8-6z" />
  </svg>
);

const CarSilhouetteIcon = ({ className = "w-6 h-6 text-[#1f3e78]" }) => (
 <img
    src={CarSilhouette}
    alt="Fuel Icon"
    className={className}
  />
);

export default function CarCard({ car, onEnquire }) {
  const [liked, setLiked] = useState(false);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  const imagesList = car.images && car.images.length > 0 ? car.images : [car.image];

  const handlePrevImg = (e) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev === 0 ? imagesList.length - 1 : prev - 1));
  };

  const handleNextImg = (e) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev === imagesList.length - 1 ? 0 : prev + 1));
  };

  return (
    <motion.div
      id={`car-card-${car.id}`}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-[2rem] border border-slate-100 shadow-[0_20px_20px_rgba(31,62,120,0.2)] transition-all duration-300 flex flex-col group h-full relative p-2 pb-5"
    >
      <div className="relative overflow-hidden bg-slate-50 h-[220px] rounded-[20px]">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setLiked(!liked);
          }}
          className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md z-20 hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer text-slate-400 hover:text-rose-500 flex items-center justify-center border border-slate-100"
          title={liked ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart
            className={`w-3.5 h-3.5 transition-all duration-200 ${liked
                ? 'fill-rose-500 text-rose-500 stroke-rose-500'
                : 'text-slate-400 stroke-[2.5]'
              }`}
          />
        </button>

        <img
          src={imagesList[currentImgIndex]}
          alt={`${car.make} ${car.model}`}
          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 flex justify-between z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <button
            onClick={handlePrevImg}
            className="w-7 h-7 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-sm pointer-events-auto cursor-pointer transition-all active:scale-90"
            title="Previous image"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleNextImg}
            className="w-7 h-7 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-sm pointer-events-auto cursor-pointer transition-all active:scale-90"
            title="Next image"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex items-center gap-1 z-10">
          {imagesList.map((_, idx) => (
            <button
              key={idx}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentImgIndex(idx);
              }}
              className={`transition-all duration-300 cursor-pointer h-1 rounded-full ${idx === currentImgIndex
                  ? 'w-4 bg-white'
                  : 'w-1 bg-white/60 hover:bg-white'
                }`}
              title={`Go to image ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between px-7 pt-4">

        <div>
          <h6 className="font-extrabold text-[#1f3e78] tracking-wider text-[20px]">From</h6>
          <div className="flex items-baseline gap-1">
            <span className="text-[32px] font-extrabold text-[#1f3e78] tracking-tight">£{car.price}</span>
            <span className="text-xl font-bold text-[#1f3e78] ml-3">per week</span>
          </div>
        </div>

        <div className="border-t border-[#1f3e78] my-1" />

        <div className="space-y-0.4">
          <h3 className="text-[#54c305] text-[19px] font-black tracking-wide uppercase">
            {car.year} {car.make} {car.model}
          </h3>
          <p className="text-[15px] font-bold text-[#1f3e78] block">
            {car.subtitle || '2.0 auto with premium pack'}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-3.5 gap-y-2.5 mt-4 text-[15px] text-[#1f3e78] ">
          <div className="flex items-center gap-2">
            <div className="w-[42px] h-[42px]  flex items-center justify-center bg-white shrink-0">
              <FuelIcon className=" text-[#1f3e78]" />
            </div>
            <span className="leading-tight">{car.fuel}</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-[42px] h-[42px]  flex items-center justify-center bg-white shrink-0">
              <GearboxIcon className=" text-[#1f3e78]" />
            </div>
            <span className="leading-tight">{car.transmission}</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-[42px] h-[42px] rounded-[10px] border border-[#1f3e78] flex items-center justify-center bg-white shrink-0">
              <UserIcon className="w-8 h-8 text-[#1f3e78]" />
            </div>
            <span className="leading-tight  ">{car.seats} seats</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-[42px] h-[42px]  flex items-center justify-center bg-white shrink-0">
              <CarSilhouetteIcon className=" text-[#1f3e78]" />
            </div>
            <span className="leading-tight">{car.type}</span>
          </div>
        </div>

        <div className="mt-4.5">
          <button
            id={`enquire-btn-${car.id}`}
            onClick={() => onEnquire(car)}
            className="w-full bg-[#54c305] hover:bg-[#449e04] text-white font-extrabold text-[14px] py-2 px-4 rounded-full shadow-md hover:shadow-[#54c305]/25 hover:scale-[1.01] transition-all duration-200 text-center cursor-pointer block uppercase tracking-wider"
          >
            Enquire
          </button>
        </div>

      </div>
    </motion.div>
  );
}
