import React from 'react';
import { ShieldCheck, Monitor, Award, BarChart2 } from 'lucide-react';

// TypeScript ke liye interface define kiya hai taaki error na aaye
interface BuyCardProps {
  price: string | number;
  originalPrice: string | number;
}

export default function BuyCard({ price, originalPrice }: BuyCardProps) {
  return (
    <div className="sticky top-24 bg-white border border-gray-100 rounded-2xl p-6 shadow-2xl w-full">
      
      {/* Mini Preview Image */}
      <img 
        src="https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?q=80&w=600" 
        alt="Course Thumbnail" 
        className="w-full h-44 rounded-2xl mb-6 object-cover" 
      />
      
      {/* Pricing Section */}
      <div className="flex items-baseline gap-3 mb-4">
        <span className="text-3xl font-black text-gray-900">${price}</span>
        <span className="text-gray-400 line-through text-lg">${originalPrice}</span>
      </div>

      <button className="w-full py-4 bg-[#49BBBD] text-white font-bold rounded-2xl mb-6 hover:bg-[#3da1a3] transition-colors">
        Buy Now
      </button>

      {/* Inclusions List */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-900">This Course included</h3>
        <ul className="flex flex-col gap-4 text-sm text-gray-500">
          <li className="flex items-center gap-3"><ShieldCheck className="w-5 h-5 text-[#49BBBD]" /> Money Back Guarantee</li>
          <li className="flex items-center gap-3"><Monitor className="w-5 h-5 text-[#49BBBD]" /> Access on all devices</li>
          <li className="flex items-center gap-3"><Award className="w-5 h-5 text-[#49BBBD]" /> Certification included</li>
          <li className="flex items-center gap-3"><BarChart2 className="w-5 h-5 text-[#49BBBD]" /> 32 Modules</li>
        </ul>
      </div>
    </div>
  );
}