// src/modules/home/HeroSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import BudgetMeter from './BudgetMeter';

export default function HeroSection({
  budget,
  setBudget,
  carType,
  setCarType,
  onSearchSubmit,
}) {
  return (
    <section 
      className="w-full relative overflow-hidden pt-28 sm:pt-36 md:pt-40 pb-5 sm:pb-12 border-b-4 border-gray-400 select-none text-left bg-cover bg-top bg-no-repeat"
      style={{
        backgroundImage: `url('https://rent2-buy-images.vercel.app/bg-hero.jpeg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'top center',
      }}
    >
      <div className="w-full max-w-[80rem] mx-auto px-4 md:px-12 relative z-10 flex flex-col gap-3 sm:gap-6">
        
        {/* Mobile spacer */}
        <div className="block sm:hidden h-[140px] w-full" />
        
        {/* Row with text on left, car on right */}
        <div className="hidden sm:flex sm:flex-row items-center justify-between sm:mb-20  2xl:pb-20 [@media(min-width:1850px)_and_(max-width:1950px)]:pb-30 [@media(min-width:1951px)_and_(max-width:2020px)]:pb-34 [@media(min-width:2021px)_and_(max-width:2100px)]:pb-42 [@media(min-width:2101px)_and_(max-width:2200px)]:pb-46 [@media(min-width:2201px)_and_(max-width:2300px)]:pb-56 [@media(min-width:2301px)_and_(max-width:2400px)]:pb-60 [@media(min-width:2401px)_and_(max-width:2500px)]:pb-68  lg:block">
          
          {/* Left Side: Heading */}
          <div className="w-[52%] lg:w-auto text-left lg:max-w-[36rem]">
            <motion.h1
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="font-sans -mt-10 sm:mt-0 lg:ms-16 xl:ms-28 xl:mt-10 font-bold text-[20px] xs:text-[30px] sm:text-[42px] md:text-[5.5rem] xl:text-[5.2rem] text-black leading-[1.05] tracking-[-0.04em] lg:tracking-[-0.05em]"
            >
              Let's find <br /> your car!
            </motion.h1>
          </div>

        </div>

        {/* Budget Meter Component */}
        <BudgetMeter
          budget={budget}
          setBudget={setBudget}
          carType={carType}
          setCarType={setCarType}
          onSearchSubmit={onSearchSubmit}
        />

      </div>
    </section>
  );
}