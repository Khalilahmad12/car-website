import React, { useState, useMemo, useEffect } from 'react';
import { ChevronLeft, ChevronRight, FilterX } from 'lucide-react';
import CarCard from './CarCard';

const ITEMS_PER_PAGE = 6;

export default function CarListSection({ cars, selectedType, maxBudget, onEnquire, onResetFilters }) {
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedType, maxBudget]);

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const matchesType = !selectedType || car.type === selectedType;
      const matchesBudget = car.price <= maxBudget;
      return matchesType && matchesBudget;
    });
  }, [cars, selectedType, maxBudget]);

  const paginatedCars = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredCars.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredCars, currentPage]);

  const totalPages = Math.ceil(filteredCars.length / ITEMS_PER_PAGE);

  return (
    <section id="available-cars" className="py-20 bg-white">
      <div className="w-[83%] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12">
          <h2 id="available-cars-title" className="text-[32px] font-black text-[#1f3e78] tracking-tight">
            Cars currently available
          </h2>
        </div>

        {filteredCars.length > 0 ? (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-17" id="car-cards-grid">
              {paginatedCars.map((car) => (
                <CarCard key={car.id} car={car} onEnquire={onEnquire} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-3 mt-16" id="pagination-controls">
                <button
                  id="prev-page-btn"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className={`px-3.5 py-2 rounded-full border transition-all duration-200 cursor-pointer flex items-center justify-center ${
                    currentPage === 1
                      ? 'bg-white text-[#1f3e78] border-[#1f3e78] cursor-not-allowed opacity-40'
                      : 'bg-white text-[#1f3e78] border-[#1f3e78] shadow-sm active:scale-95'
                  }`}
                >
                  <ChevronLeft className="w-5 h-5 stroke-[1.8]" />
                </button>

                <button
                  id="next-page-btn"
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className={`px-3.5 py-2 rounded-full border transition-all duration-200 cursor-pointer flex items-center justify-center ${
                    currentPage === totalPages
                      ? 'bg-white text-[#1f3e78] border-[#1f3e78] cursor-not-allowed opacity-40'
                      : 'bg-white text-[#1f3e78] border-[#1f3e78] shadow-sm active:scale-95'
                  }`}
                >
                  <ChevronRight className="w-5 h-5 stroke-[1.8]" />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-100 shadow-md p-12 text-center max-w-lg mx-auto space-y-5" id="no-cars-match">
            <div className="bg-rose-50 text-rose-500 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto border border-rose-100">
              <FilterX className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-800">No cars match your budget</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Currently, we don't have {selectedType ? selectedType.toLowerCase() + 's' : 'vehicles'} listed below £{maxBudget} per month. Try sliding the budget range slider higher or viewing different types!
              </p>
            </div>
            <button
              id="reset-filters-btn"
              onClick={onResetFilters}
              className="bg-slate-800 hover:bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider py-3 px-6 rounded-xl shadow-md transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
