import React, { useState } from 'react';

// Fuel / Gas Station Icon
const FuelIcon = ({ className = "w-7 h-7 text-[#345185]" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 11.25V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-4.5c0-.4.3-.7.7-.7h.3v3.5a2.5 2.5 0 0 0 5 0V12a1 1 0 0 0-1-.75zM12 9H8V6h4v3zm6.5 6.25a.75.75 0 0 1-1.5 0v-3.5c0-.4.3-.7.7-.7h.1a.75.75 0 0 1 .7.7v3.5z" />
  </svg>
);

// Gearbox / Automatic Icon
const GearboxIcon = ({ className = "w-7 h-7 text-[#345185]" }) => (
  <svg 
    className={className} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.3" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M6 4h12" />
    <path d="M6 12h12" />
    <path d="M6 20h12" />
    <path d="M9 4v16" />
    <path d="M15 4v16" />
  </svg>
);

// Seats / User Icon
const SeatsIcon = ({ className = "w-7 h-7 text-[#345185]" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="8" r="4" />
    <path d="M12 14c-4.42 0-8 2.58-8 6v1h16v-1c0-3.42-3.58-6-8-6z" />
  </svg>
);

// Car / Sedan Silhouette Icon
const SedanIcon = ({ className = "w-7 h-7 text-[#345185]" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 11h3c.6 0 1-.4 1-1V9c0-1.1-.9-2-2-2h-3.2l-2.3-3.4C15.2 3.2 14.6 3 14 3H8c-.6 0-1.2.2-1.5.6L4.2 7H2C.9 7 0 7.9 0 9v3c0 .6.4 1 1 1h1.1c.4 1.7 2 3 3.9 3s3.5-1.3 3.9-3h4.2c.4 1.7 2 3 3.9 3s3.5-1.3 3.9-3H23c.6 0 1-.4 1-1v-1c0-.6-.4-1-1-1h-4zm-13 4c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm12 0c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
  </svg>
);

export default function CarDetailSection({ car, onBack, onApply }) {
  const defaultImages = [
    'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1000'
  ];

  const imagesList = car && car.images && car.images.length > 0 ? car.images : defaultImages;
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('specs');
  const [isLiked, setIsLiked] = useState(false);

  const activeImage = imagesList[activeImageIndex] || imagesList[0];

  const make = car?.make || 'MERCEDES BENZ';
  const model = car?.model || 'CLA';
  const type = car?.type || 'SALOON';
  const price = car?.price || 268;

  const isCla = car?.id === 'car-cla' || model.toLowerCase().includes('cla') || true;
  const reg = car?.year ? `${car.year} (${car.year.toString().slice(-2)}reg)` : '2014 (63reg)';
  const mileage = isCla ? '21,928 miles' : '44,212 miles';
  const engineSize = car?.fuel === 'Electric' ? 'Electric' : '1.6L';
  const color = isCla ? 'Patagonia Red' : 'Cosmic Grey';
  const dispVal = isCla ? '1600cc' : '1998cc';
  const hpVal = isCla ? '156 hp' : '180 bhp';
  const torqueVal = isCla ? '250 NM 258 lb-ft' : '270 NM 265 lb-ft';
  const speedVal = isCla ? '143 mph (230 km/h)' : '145 mph';
  const transVal = isCla ? '5 speed manual' : '7 speed automatic';

  return (
    <div id="car-detail-page" className="bg-white min-h-screen flex flex-col font-sans text-[#345185]">
      
      {/* Top Green Hero Banner */}
      <div 
        className="w-full pt-28 sm:pt-32 md:pt-36 pb-12 sm:pb-16 bg-[#82c638] bg-cover bg-center bg-no-repeat shadow-xs"
        style={{ backgroundImage: "url('https://rent2-buy-images.vercel.app/section-bg%20(1).png')" }}
      >
        <div className="max-w-5xl mx-auto px-6 sm:px-10 text-left">
          <h1 id="detail-banner-title" className="text-3xl sm:text-4xl md:text-[52px] font-black text-black tracking-tight leading-tight">
            Is this your car?
          </h1>
        </div>
      </div>

      {/* Main Details Body */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-6 sm:px-10 py-8 md:py-12 bg-white">
        
        {/* Top 2 Columns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
          
          {/* Left Column - Image Gallery */}
          <div className="lg:col-span-7 space-y-3.5">
            
            {/* Main Featured Image Box */}
            <div className="relative aspect-[1.46/1] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-xs group">
              <img 
                src={activeImage} 
                alt={`${make} ${model}`}
                className="w-full h-full object-cover transition-opacity duration-300 cursor-pointer"
                referrerPolicy="no-referrer"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveImageIndex((prev) => (prev + 1) % imagesList.length);
                }}
              />

              {/* Heart Icon Button Top Right */}
              <button 
                type="button"
                onClick={() => setIsLiked(!isLiked)}
                className="absolute top-3.5 right-3.5 w-8.5 h-8.5 rounded-full bg-white/90 hover:bg-white border border-slate-200 shadow-xs flex items-center justify-center transition-all cursor-pointer z-10"
                title={isLiked ? "Remove from favorites" : "Add to favorites"}
              >
                <svg 
                  className={`w-4 h-4 ${isLiked ? 'text-rose-500 fill-rose-500' : 'text-slate-500'}`} 
                  viewBox="0 0 24 24" 
                  fill={isLiked ? "currentColor" : "none"} 
                  stroke="currentColor" 
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>

              {/* Carousel Dots Indicator Center Bottom */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/25 backdrop-blur-xs px-2.5 py-1 rounded-full">
                {imagesList.slice(0, 5).map((_, idx) => (
                  <div 
                    key={idx}
                    className={`h-1.5 rounded-full transition-all ${
                      activeImageIndex === idx ? 'w-4 bg-white' : 'w-1.5 bg-white/60'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* 5 Gallery Thumbnails */}
            <div className="grid grid-cols-5 gap-2.5 pt-1">
              {imagesList.slice(0, 5).map((imgUrl, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveImageIndex(index)}
                  className={`aspect-[1.38/1] rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-slate-100 ${
                    activeImageIndex === index 
                      ? 'border-[#82c638] shadow-xs' 
                      : 'border-transparent opacity-85 hover:opacity-100'
                  }`}
                >
                  <img 
                    src={imgUrl} 
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>

          </div>

          {/* Right Column - Title, Specs & Apply Button */}
          <div className="lg:col-span-5 space-y-5 text-left">
            
            {/* Title */}
            <div>
              <h2 className="text-xl sm:text-2xl md:text-[26px] font-black text-[#54c305] tracking-tight uppercase leading-snug">
                {make} {model} {type}
              </h2>
            </div>

            {/* Centered Price Section */}
            <div className="text-center py-1">
              <div className="inline-flex items-baseline justify-center gap-2">
                <span className="text-4xl sm:text-5xl font-black text-[#345185] tracking-tight">£{price}</span>
                <span className="text-base sm:text-lg font-bold text-[#345185]">per week</span>
              </div>
            </div>

            {/* Key Value Pairs Specifications Table */}
            <div className="space-y-2 text-sm sm:text-[15px] text-[#345185] max-w-sm mx-auto lg:mx-0">
              <div className="grid grid-cols-2 gap-4">
                <span className="text-[#345185] font-medium">Brand</span>
                <span className="font-bold text-[#345185]">{car?.make || 'Mercedes Benz'}</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <span className="text-[#345185] font-medium">Model</span>
                <span className="font-bold text-[#345185]">{car?.model || 'CLA'}</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <span className="text-[#345185] font-medium">Registration</span>
                <span className="font-bold text-[#345185]">{reg}</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <span className="text-[#345185] font-medium">Mileage</span>
                <span className="font-bold text-[#345185]">{mileage}</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <span className="text-[#345185] font-medium">Engine</span>
                <span className="font-bold text-[#345185]">{engineSize}</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <span className="text-[#345185] font-medium">Body colour</span>
                <span className="font-bold text-[#345185]">{color}</span>
              </div>
            </div>

            {/* Apply Now Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={onApply}
                className="w-full bg-[#54c305] hover:bg-[#46a802] active:scale-[0.98] text-white font-extrabold text-base sm:text-lg py-3 px-8 rounded-full shadow-md text-center cursor-pointer transition-all duration-200 block"
              >
                Apply now
              </button>
            </div>

            {/* 4 Feature Badges Grid with Rounded Border Box Icons */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-4 pt-3 text-sm sm:text-[15px] font-bold text-[#345185]">
              {/* Petrol */}
              <div className="flex items-center gap-3">
                <div className="w-[52px] h-[52px] sm:w-[56px] sm:h-[56px] rounded-[14px] border-2 border-[#345185] flex items-center justify-center bg-white shrink-0">
                  <FuelIcon className="w-7 h-7 text-[#345185]" />
                </div>
                <span className="text-[#345185] font-bold">{car?.fuel || 'Petrol'}</span>
              </div>

              {/* Automatic */}
              <div className="flex items-center gap-3">
                <div className="w-[52px] h-[52px] sm:w-[56px] sm:h-[56px] rounded-[14px] border-2 border-[#345185] flex items-center justify-center bg-white shrink-0">
                  <GearboxIcon className="w-7 h-7 text-[#345185]" />
                </div>
                <span className="text-[#345185] font-bold">{car?.transmission || 'Automatic'}</span>
              </div>

              {/* 5 seats */}
              <div className="flex items-center gap-3">
                <div className="w-[52px] h-[52px] sm:w-[56px] sm:h-[56px] rounded-[14px] border-2 border-[#345185] flex items-center justify-center bg-white shrink-0">
                  <SeatsIcon className="w-7 h-7 text-[#345185]" />
                </div>
                <span className="text-[#345185] font-bold">{car?.seats || 5} seats</span>
              </div>

              {/* Sedan */}
              <div className="flex items-center gap-3">
                <div className="w-[52px] h-[52px] sm:w-[56px] sm:h-[56px] rounded-[14px] border-2 border-[#345185] flex items-center justify-center bg-white shrink-0">
                  <SedanIcon className="w-7 h-7 text-[#345185]" />
                </div>
                <span className="text-[#345185] font-bold">{car?.type || 'Sedan'}</span>
              </div>
            </div>

          </div>
        </div>

        {/* Description Paragraph */}
        <p className="text-sm sm:text-base text-[#345185] font-bold leading-relaxed text-left my-10 max-w-4xl">
          The 2016 Mercedes–Benz CLA 1.6 offers a stylish, compact luxury sedan with efficient performance, modern features, and a sleek design, making it a popular choice for those seeking elegance and practicality.
        </p>

        {/* Vehicle Specification Section */}
        <div className="space-y-4 text-left">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1f3e78] tracking-tight">
            Vehicle specification
          </h2>

          {/* Green Bordered Table Box */}
          <div className="border-2 border-[#82c638] rounded-2xl overflow-hidden bg-white shadow-xs">
            
            {/* Specs Header Tabs with Green Dividers */}
            <div className="grid grid-cols-2 sm:grid-cols-5 border-b border-[#82c638] bg-white">
              <button
                type="button"
                onClick={() => setActiveTab('specs')}
                className={`py-3.5 px-3 text-center text-xs sm:text-[13px] font-bold transition-all border-r border-[#82c638] last:border-r-0 cursor-pointer flex items-center justify-center min-h-[52px] ${
                  activeTab === 'specs'
                    ? 'text-[#1f3e78] bg-white shadow-xs'
                    : 'text-[#1f3e78]/80 hover:text-[#1f3e78] bg-slate-50/50'
                }`}
              >
                Engine & Mechanical Performance
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('dims')}
                className={`py-3.5 px-3 text-center text-xs sm:text-[13px] font-bold transition-all border-r border-[#82c638] last:border-r-0 cursor-pointer flex items-center justify-center min-h-[52px] ${
                  activeTab === 'dims'
                    ? 'text-[#1f3e78] bg-white shadow-xs'
                    : 'text-[#1f3e78]/80 hover:text-[#1f3e78] bg-slate-50/50'
                }`}
              >
                Dimensions & Weight
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('space')}
                className={`py-3.5 px-3 text-center text-xs sm:text-[13px] font-bold transition-all border-r border-[#82c638] last:border-r-0 cursor-pointer flex items-center justify-center min-h-[52px] ${
                  activeTab === 'space'
                    ? 'text-[#1f3e78] bg-white shadow-xs'
                    : 'text-[#1f3e78]/80 hover:text-[#1f3e78] bg-slate-50/50'
                }`}
              >
                Space & Capacity
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('economy')}
                className={`py-3.5 px-3 text-center text-xs sm:text-[13px] font-bold transition-all border-r border-[#82c638] last:border-r-0 cursor-pointer flex items-center justify-center min-h-[52px] ${
                  activeTab === 'economy'
                    ? 'text-[#1f3e78] bg-white shadow-xs'
                    : 'text-[#1f3e78]/80 hover:text-[#1f3e78] bg-slate-50/50'
                }`}
              >
                Economy & Efficiency
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('safety')}
                className={`py-3.5 px-3 text-center text-xs sm:text-[13px] font-bold transition-all border-r border-[#82c638] last:border-r-0 cursor-pointer flex items-center justify-center min-h-[52px] ${
                  activeTab === 'safety'
                    ? 'text-[#1f3e78] bg-white shadow-xs'
                    : 'text-[#1f3e78]/80 hover:text-[#1f3e78] bg-slate-50/50'
                }`}
              >
                Safety & Technology
              </button>
            </div>

            {/* Active Tab Content */}
            <div className="p-6 sm:p-8 text-xs sm:text-sm text-[#1f3e78] bg-white">
              {activeTab === 'specs' && (
                <div className="space-y-6 max-w-md">
                  {/* Engine */}
                  <div className="space-y-2">
                    <h3 className="font-bold text-[#1f3e78] text-sm sm:text-base">Engine</h3>
                    <div className="space-y-1 pl-0">
                      <div className="flex justify-between py-1 border-b border-[#82c638]">
                        <span className="text-[#1f3e78] font-medium">Cylinders</span>
                        <span className="font-bold text-[#1f3e78]">4</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-[#82c638]">
                        <span className="text-[#1f3e78] font-medium">Displacement</span>
                        <span className="font-bold text-[#1f3e78]">{dispVal}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-[#82c638]">
                        <span className="text-[#1f3e78] font-medium">Induction</span>
                        <span className="font-bold text-[#1f3e78]">Turbo</span>
                      </div>
                    </div>
                  </div>

                  {/* Performance */}
                  <div className="space-y-2 pt-2">
                    <h3 className="font-bold text-[#1f3e78] text-sm sm:text-base">Performance</h3>
                    <div className="space-y-1 pl-0">
                      <div className="flex justify-between py-1 border-b border-[#82c638]">
                        <span className="text-[#1f3e78] font-medium">Horse power</span>
                        <span className="font-bold text-[#1f3e78]">{hpVal}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-[#82c638]">
                        <span className="text-[#1f3e78] font-medium">Torque</span>
                        <span className="font-bold text-[#1f3e78]">{torqueVal}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-[#82c638]">
                        <span className="text-[#1f3e78] font-medium">Top speed</span>
                        <span className="font-bold text-[#1f3e78]">{speedVal}</span>
                      </div>
                    </div>
                  </div>

                  {/* Transmission */}
                  <div className="space-y-2 pt-2">
                    <h3 className="font-bold text-[#1f3e78] text-sm sm:text-base">Transmission</h3>
                    <div className="space-y-1 pl-0">
                      <div className="flex justify-between py-1 border-b border-[#82c638]">
                        <span className="text-[#1f3e78] font-medium">Type</span>
                        <span className="font-bold text-[#1f3e78]">{transVal}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'dims' && (
                <div className="space-y-2 py-2 max-w-md">
                  <div className="flex justify-between py-2 border-b border-[#82c638]">
                    <span className="text-[#1f3e78] font-medium">Length</span>
                    <span className="font-bold text-[#1f3e78]">4630 mm</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#82c638]">
                    <span className="text-[#1f3e78] font-medium">Width</span>
                    <span className="font-bold text-[#1f3e78]">1777 mm</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#82c638]">
                    <span className="text-[#1f3e78] font-medium">Height</span>
                    <span className="font-bold text-[#1f3e78]">1432 mm</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#82c638]">
                    <span className="text-[#1f3e78] font-medium">Wheelbase</span>
                    <span className="font-bold text-[#1f3e78]">2699 mm</span>
                  </div>
                </div>
              )}

              {activeTab === 'space' && (
                <div className="space-y-2 py-2 max-w-md">
                  <div className="flex justify-between py-2 border-b border-[#82c638]">
                    <span className="text-[#1f3e78] font-medium">Seats</span>
                    <span className="font-bold text-[#1f3e78]">5 Seats</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#82c638]">
                    <span className="text-[#1f3e78] font-medium">Luggage Capacity</span>
                    <span className="font-bold text-[#1f3e78]">470 Litres</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#82c638]">
                    <span className="text-[#1f3e78] font-medium">Fuel Tank</span>
                    <span className="font-bold text-[#1f3e78]">50 Litres</span>
                  </div>
                </div>
              )}

              {activeTab === 'economy' && (
                <div className="space-y-2 py-2 max-w-md">
                  <div className="flex justify-between py-2 border-b border-[#82c638]">
                    <span className="text-[#1f3e78] font-medium">Fuel Consumption (Urban)</span>
                    <span className="font-bold text-[#1f3e78]">39.8 mpg</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#82c638]">
                    <span className="text-[#1f3e78] font-medium">Fuel Consumption (Extra Urban)</span>
                    <span className="font-bold text-[#1f3e78]">61.4 mpg</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#82c638]">
                    <span className="text-[#1f3e78] font-medium">Fuel Consumption (Combined)</span>
                    <span className="font-bold text-[#1f3e78]">51.4 mpg</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#82c638]">
                    <span className="text-[#1f3e78] font-medium">CO2 Emissions</span>
                    <span className="font-bold text-[#1f3e78]">124 g/km</span>
                  </div>
                </div>
              )}

              {activeTab === 'safety' && (
                <div className="space-y-3 py-2 max-w-md">
                  <div className="flex items-center gap-2.5 text-[#1f3e78] border-b border-[#82c638] pb-2">
                    <span className="text-[#54c305] font-bold">✓</span>
                    <span className="font-medium">Euro NCAP Rating: 5 Stars Certified</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[#1f3e78] border-b border-[#82c638] pb-2">
                    <span className="text-[#54c305] font-bold">✓</span>
                    <span className="font-medium">Airbags: Complete Driver, Passenger & Curtain set</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[#1f3e78] border-b border-[#82c638] pb-2">
                    <span className="text-[#54c305] font-bold">✓</span>
                    <span className="font-medium">ABS & ESP Braking Assist Control</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[#1f3e78] border-b border-[#82c638] pb-2">
                    <span className="text-[#54c305] font-bold">✓</span>
                    <span className="font-medium">Isofix Child Seat Mounting System</span>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

      </main>

      {/* Bottom Soft Shadow Section with Back Oval Button */}
      <div className="w-full bg-gradient-to-b from-[#eee8fc] via-[#ffffff] to-[#ffffff] pt-10 pb-16 text-center flex justify-center items-center">
        <button
          type="button"
          onClick={onBack}
          className="border border-[#1f3e78] text-[#1f3e78] font-bold text-sm px-10 py-1.5 rounded-full hover:bg-[#1f3e78] hover:text-white transition-all cursor-pointer bg-white/80 shadow-2xs"
        >
          Back
        </button>
      </div>

    </div>
  );
}