import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const REVIEWS_DATA = [
  {
    id: 'rev-1',
    title: 'Amazing',
    content: 'Amazing service , easy to use product, will definitely be buying my next car this way, highly recommend!',
    author: 'Simon Burns'
  },
  {
    id: 'rev-2',
    title: 'Perfect',
    content: "Absolutely love my new Clio, it's better than I could have ever hope for, it's just perfect",
    author: 'Claire Mills'
  },
  {
    id: 'rev-3',
    title: 'Wow',
    content: "Looking at the car I now have on my driveway and all I can say is Wow. The neighbours must think I've won the lottery ",
    author: 'Mark Turner'
  },
  {
    id: 'rev-4',
    title: 'Highly recommend',
    content: 'Very professional. Clear pricing without hidden admin fees. Highly recommend this team to anyone.',
    author: 'James Wilson'
  }
];

export default function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? REVIEWS_DATA.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev === REVIEWS_DATA.length - 1 ? 0 : prev + 1));
  };

  const visibleReviews = [
    REVIEWS_DATA[startIndex],
    REVIEWS_DATA[(startIndex + 1) % REVIEWS_DATA.length],
    REVIEWS_DATA[(startIndex + 2) % REVIEWS_DATA.length]
  ];

  return (
    <section id="testimonials" className="py-20 bg-[#0a131f] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12">
          <h2 id="testimonials-title" className="text-3xl md:text-4xl font-semibold font-display tracking-normal text-white">
            What our customers say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="testimonials-grid">
          {visibleReviews.map((review, index) => (
            <div
              key={`${review.id}-${index}`}
              id={`review-card-${review.id}`}
              className="bg-white rounded-[1rem] p-8 text-slate-800 shadow-xl flex flex-col justify-between min-h-[230px] relative transition-all duration-300"
            >
              <div className="space-y-7">
                <h4 className="font-samibold text-slate-900 tracking-normal text-[30px] leading-normal font-display ">
                  {review.title}
                </h4>
                <p className="text-[13px] text-slate-700 leading-relaxed font-medium">
                  “{review.content}”
                </p>
              </div>

              <div className="flex justify-between items-center mt-6">
                <div className="flex items-center gap-[4px] select-none shrink-0">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-6 h-6 bg-black flex items-center justify-center">
                      <Star className="w-3.5 h-3.5 fill-white text-white stroke-none" />
                    </div>
                  ))}
                </div>
                
                <span className="text-[13px] font-samibold text-[#000000] tracking-normal">
                  {review.author}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-6 relative">
          <div className="w-full pt-3 text-center md:text-right text-[12px] font-medium text-slate-400">
            Tru Score rated 4.8 / 5
          </div>

          <div className="flex gap-4" id="testimonials-nav">
            <button
              id="prev-testimonial-btn"
              onClick={handlePrev}
              className="w-14 h-10 bg-white hover:bg-slate-100 rounded-full border border-slate-300 flex items-center justify-center text-slate-700 transition-all duration-200 cursor-pointer shadow-sm active:scale-90"
              title="Previous reviews"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
            </button>
            <button
              id="next-testimonial-btn"
              onClick={handleNext}
              className="w-14 h-10 bg-white hover:bg-slate-100 rounded-full border border-slate-300 flex items-center justify-center text-slate-700 transition-all duration-200 cursor-pointer shadow-sm active:scale-90"
              title="Next reviews"
            >
              <ChevronRight className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
