'use client';

import React from 'react';

interface PriceSliderProps {
  priceRange: [number, number];
  onPriceChange: (range: [number, number]) => void;
  min?: number;
  max?: number;
}

const PriceSlider: React.FC<PriceSliderProps> = ({
  priceRange,
  onPriceChange,
  min = 0,
  max = 1000,
}) => {
  const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMax = Number(e.target.value);
    onPriceChange([priceRange[0], newMax]);
  };

  return (
    <div>
      <h3 className="text-white font-semibold text-lg mb-4">Price</h3>
      <div className="space-y-4">
        {/* Slider */}
        <input
          type="range"
          min={min}
          max={max}
          value={priceRange[1]}
          onChange={handleMaxPriceChange}
          className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer 
                     [&::-webkit-slider-thumb]:appearance-none 
                     [&::-webkit-slider-thumb]:w-4 
                     [&::-webkit-slider-thumb]:h-4 
                     [&::-webkit-slider-thumb]:bg-white 
                     [&::-webkit-slider-thumb]:rounded-full 
                     [&::-webkit-slider-thumb]:cursor-pointer
                     [&::-moz-range-thumb]:w-4 
                     [&::-moz-range-thumb]:h-4 
                     [&::-moz-range-thumb]:bg-white 
                     [&::-moz-range-thumb]:rounded-full 
                     [&::-moz-range-thumb]:border-0
                     [&::-moz-range-thumb]:cursor-pointer"
        />

        {/* Price Display */}
        <div className="flex items-center justify-between text-white/90 text-sm">
          <span>${priceRange[0]}</span>
          <span className="text-white font-medium">${priceRange[1]}</span>
        </div>
      </div>
    </div>
  );
};

export default PriceSlider;
