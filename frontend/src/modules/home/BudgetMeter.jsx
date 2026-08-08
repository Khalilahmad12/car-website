import React from 'react';

const BUDGET_STEPS = [20, 40, 60, 80, 100];
const CAR_TYPES = ['Hatchback', 'Sedan', 'MPV/Van', 'SUV', 'Sports'];

// Exact visual alignment percentages so the green bar ends right under each price label
const STEP_FILL_PERCENTAGES = [7.5, 27, 50, 73, 100];

export default function BudgetMeter({
  budget = 40,
  setBudget,
  carType = 'SUV',
  setCarType,
  onSearchSubmit,
}) {
  // Find current budget index (default to 1 for £40)
  const currentBudgetIndex = (() => {
    const idx = BUDGET_STEPS.indexOf(Number(budget));
    return idx !== -1 ? idx : 1;
  })();

  const handleStepClick = (idx) => {
    if (setBudget) {
      setBudget(BUDGET_STEPS[idx]);
    }
  };

  const handleCarTypeClick = (type) => {
    if (setCarType) {
      setCarType(type);
    }
  };

  const handleSearch = () => {
    if (onSearchSubmit) {
      onSearchSubmit();
    } else {
      const target = document.getElementById('car-list-section') || document.getElementById('cars');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const fillPercentage = STEP_FILL_PERCENTAGES[currentBudgetIndex] || 38;

  return (
    <div className="relative w-full max-w-[95%] mx-auto z-20 my-2  px-1 xs:px-2 sm:px-0 font-sans">
      {/* Main White Card Container */}
      <div 
        id="budget-selection-card"
        className="w-full bg-white rounded-[24px] sm:rounded-[32px] px-4 xs:px-6 sm:px-10 pt-5 pb-11 sm:pt-3 sm:pb-15 shadow-[0_24px_36px_rgba(31,62,120,0.30)] relative border border-gray-100"
      >
        <div className="flex flex-col gap-3 sm:gap-4.5 w-full">

          {/* Row 0: Top Budget Numbers Header (£20 £40 £60 £80 £100+) */}
          <div className="flex items-center w-full">
            {/* Left Label Spacer - Matches exact width of left labels column */}
            <div className="w-[100px] xs:w-[125px] sm:w-[175px] md:w-[190px] shrink-0" />

            {/* Right Numbers Container - Aligned over the progress bar track */}
            <div className="flex-1 flex justify-between items-center px-4">
              {BUDGET_STEPS.map((step, idx) => {
                const isSelected = currentBudgetIndex === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleStepClick(idx)}
                    className={`font-sans transition-all cursor-pointer border-none bg-transparent p-0 select-none ${
                      isSelected
                        ? 'text-[#5ec612] font-bold text-sm xs:text-base sm:text-xl md:text-2xl tracking-tight scale-105'
                        : 'text-[#000000] font-bold text-xs xs:text-sm sm:text-lg md:text-2xl tracking-tight hover:text-[#5ec612]'
                    }`}
                  >
                    £{step}{idx === BUDGET_STEPS.length - 1 ? '+' : ''}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Row 1: By weekly budget + Progress Bar Track */}
          <div className="flex items-center w-full pb-3">
            {/* Left Label */}
            <div className="w-[100px] xs:w-[125px] sm:w-[175px] md:w-[190px] shrink-0 pr-1 sm:pr-2">
              <span className="font-bold text-[#2f4d7e] text-[11px] xs:text-xs sm:text-lg md:text-[20px]  tracking-normal block">
                By weekly budget
              </span>
            </div>

            {/* Right Progress Bar Track */}
            <div className="flex-1 w-full">
              <div className="border-[1.5px] sm:border-[2px] border-[#162b4d] rounded-full p-[3px] px-4 bg-white relative h-8 xs:h-9 sm:h-[50px] flex items-center shadow-xs">
                <div 
                  className="w-full h-2.5 xs:h-3 sm:h-[15px] rounded-full bg-[#2f4d7e] relative overflow-hidden cursor-pointer flex items-center"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const clickX = e.clientX - rect.left;
                    const pct = clickX / rect.width;
                    const nearestIdx = Math.round(pct * (BUDGET_STEPS.length - 1));
                    handleStepClick(Math.max(0, Math.min(BUDGET_STEPS.length - 1, nearestIdx)));
                  }}
                >
                  {/* Green Progress Fill Bar */}
                  <div 
                    className="h-full bg-[#5ec612] rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${fillPercentage}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: or by car type + Segmented Selector */}
          <div className="flex items-center w-full mt-0.5 sm:mt-1">
            {/* Left Label */}
            <div className="w-[100px] xs:w-[125px] sm:w-[175px] md:w-[190px] shrink-0 pr-1 sm:pr-2">
              <span className="font-bold text-[#2f4d7e] text-[11px] xs:text-xs sm:text-lg md:text-[20px] tracking-normal block">
                or by car type
              </span>
            </div>

            {/* Right Segmented Selector */}
            <div className="flex-1 w-full">
              <div className="border-[1.5px] sm:border-[2px] border-[#162b4d] rounded-full  bg-white flex items-center justify-between h-8 xs:h-9 sm:h-[50px]">
                {CAR_TYPES.map((type) => {
                  const isSelected = carType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => handleCarTypeClick(type)}
                      className={`flex-1 h-full text-center flex items-center justify-center text-[10px] xs:text-[11px] sm:text-sm md:text-[19px] transition-all duration-200 cursor-pointer rounded-full ${
                        isSelected
                          ? 'bg-[#5ec612] text-white border-[1.5px] border-[#162b4d] font-black shadow-xs'
                          : 'bg-transparent text-black hover:text-[#5ec612] border-[1.5px] border-transparent'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Floating Pill Button ("Search for your car") */}
        <div className="absolute -bottom-5 sm:-bottom-6 left-1/2 -translate-x-1/2 z-30">
          <button
            type="button"
            onClick={handleSearch}
            className="bg-gradient-to-b from-[#2f4d7e] via-[#1b2f56] to-[#0c1832] hover:from-[#3b578c] hover:to-[#122246] border-[2px] sm:border-[2.5px] border-white text-white font-bold text-xs xs:text-sm sm:text-lg md:text-2xl px-6 xs:px-8 sm:px-20 py-2 sm:py-3 rounded-full tracking-wide shadow-[0_8px_24px_rgba(12,24,50,0.4)] transition-all transform hover:scale-[1.02] active:scale-95 cursor-pointer whitespace-nowrap tracking-wide font-sans"
          >
            Search for your car
          </button>
        </div>

      </div>
    </div>
  );
}
