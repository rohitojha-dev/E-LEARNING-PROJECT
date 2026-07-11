 
 "use client"; 


 import React, { useState } from 'react';
import { Star, ShieldCheck, Monitor, Award, BarChart2, Send, PhoneCall } from 'lucide-react';
 export default function CourseContent() {
  const [activeTab, setActiveTab] = useState('Overview');

  return (
 <main className="w-full px-4 sm:px-8 md:px-16 py-8 relative min-h-screen">
        {/* BANNER SECTION */}
        <div className="w-full h-[250px] sm:h-[400px] md:h-[400px] relative rounded-2xl overflow-hidden shadow-md">
          <img 
            src="https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?q=80&w=1500" 
            alt="Course Main Banner" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10"></div>
        </div>

        {/* TWO-COLUMN CONTENT */}
        <div className="w-full relative mt-6 md:mt-8">
          
          {/* LEFT COLUMN: TABS & REVIEWS */}
          <div className="w-full lg:w-[63%] flex flex-col gap-8">
            
            {/* TABS NAVIGATION */}
            <div className="flex flex-wrap gap-4 border-b border-gray-100 pb-2">
              {['Overview', 'Curriculum', 'Instructor', 'Reviews'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-xl text-sm md:text-base font-semibold transition-all duration-200 ${
                    activeTab === tab 
                      ? 'bg-[#49BBBD]/10 text-[#49BBBD] shadow-sm' 
                      : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Empty space block for mobile absolute layout */}
            <div className="block lg:hidden h-[630px] sm:h-[660px] w-full"></div>

            {/* BLUE RATING & PROGRESS BOX (BACKGROUND COLOR: #9DCCFF4D) */}
            <div className="border border-gray-100 rounded-2xl p-6 shadow-sm" style={{ backgroundColor: 'rgba(157, 204, 255, 0.3)' }}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center border-b border-gray-200/50 pb-8">
                
                {/* 4 out of 5 Summary Box */}
                <div className="bg-white p-6 rounded-2xl flex flex-col items-center justify-center text-center shadow-sm border border-blue-50">
                  <span className="text-4xl font-black text-[#494949]">4 out of 5</span>
                  <div className="flex gap-1 my-2 text-orange-400">
                    <Star className="fill-current w-5 h-5" />
                    <Star className="fill-current w-5 h-5" />
                    <Star className="fill-current w-5 h-5" />
                    <Star className="fill-current w-5 h-5" />
                    <Star className="w-5 h-5" />
                  </div>
                  <span className="text-gray-400 text-sm">Top Rating</span>
                </div>

                {/* Stars Progress Bars */}
                <div className="md:col-span-2 flex flex-col gap-3">
                  {[5, 4, 3, 2, 1].map((stars) => (
                    <div key={stars} className="flex items-center gap-4 text-sm font-medium text-gray-700">
                      <span className="w-12">{stars} Stars</span>
                      <div className="w-full h-2 bg-white/60 rounded-full overflow-hidden">
                        {/* PROGRESS BAR FILL COLOR FIXED TO #49BBBD */}
                        <div 
                          className="h-full rounded-full transition-all" 
                          style={{ 
                            width: stars === 5 || stars === 4 || stars === 1 ? '85%' : '0%',
                            backgroundColor: '#49BBBD' 
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* COMMENTS LIST */}
              <div className="flex flex-col gap-6 mt-8">
                {[1, 2].map((review) => (
                  <div key={review} className="flex flex-col gap-3 border-b border-gray-200/30 pb-6 last:border-none last:pb-0">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img 
                          src="https://api.dicebear.com/7.x/avataaars/svg?seed=Lina" 
                          alt="User Profile" 
                          className="w-12 h-12 rounded-full bg-gray-100"
                        />
                        <div>
                          <h4 className="font-bold text-gray-800">Lina</h4>
                          <div className="flex text-orange-400 w-4 h-4 gap-0.5">
                            <Star className="fill-current" />
                            <Star className="fill-current" />
                            <Star className="fill-current" />
                            <Star className="fill-current" />
                            <Star className="fill-current" />
                          </div>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500">3 Month</span>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively...
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: OVERLAPPING BUY CARD */}
          <div className="absolute -top-[60px] sm:-top-[100px] md:-top-[150px] right-0 left-0 lg:left-auto lg:w-[33%] mx-auto lg:mx-0 z-30">
            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-2xl">
              
              {/* Mini Preview Image */}
              <div className="w-full h-44 rounded-2xl overflow-hidden relative mb-6 shadow-inner">
                <img 
                  src="https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?q=80&w=600" 
                  alt="Mini Preview" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Pricing Section */}
              <div className="flex items-baseline gap-3 mb-1">
                <span className="text-3xl font-black text-gray-900">$49.65</span>
                <span className="text-gray-400 line-through text-lg">$99.99</span>
                <span className="text-gray-500 font-medium text-lg">50% Off</span>
              </div>

              <p className="text-[#49BBBD] text-xs font-semibold mb-6">11 hour left at this price</p>

              {/* BRANDING BUTTON COLOR: #49BBBD */}
              <button 
                className="w-full py-4 text-white font-bold rounded-2xl text-center shadow-md transition-colors mb-8 text-base"
                style={{ backgroundColor: '#49BBBD' }}
                onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#3da1a3')}
                onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#49BBBD')}
              >
                Buy Now
              </button>

              {/* Inclusions */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">This Course included</h3>
                <ul className="flex flex-col gap-4 text-sm text-gray-500">
                  <li className="flex items-center gap-3"><ShieldCheck className="w-5 h-5 text-[#49BBBD]" /> Money Back Guarantee</li>
                  <li className="flex items-center gap-3"><Monitor className="w-5 h-5 text-[#49BBBD]" /> Access on all devices</li>
                  <li className="flex items-center gap-3"><Award className="w-5 h-5 text-[#49BBBD]" /> Certification of completion</li>
                  <li className="flex items-center gap-3"><BarChart2 className="w-5 h-5 text-[#49BBBD]" /> 32 Moduls</li>
                </ul>
              </div>

              {/* B2B Training Info */}
              <div className="border-t border-gray-100 pt-6 mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Training 5 or more people?</h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively...
                </p>
              </div>

              {/* Social Shares */}
              <div className="border-t border-gray-100 pt-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Share this course</h3>
                <div className="flex flex-wrap gap-4 items-center">
                  
                  {/* Twitter (X) */}
                  <a href="#" className="text-gray-400 hover:text-black transition-colors">
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </a>

                  {/* Facebook */}
                  <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
                    </svg>
                  </a>

                  {/* Youtube */}
                  <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93?.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  </a>

                  {/* Instagram */}
                  <a href="#" className="text-gray-400 hover:text-pink-600 transition-colors">
                    <svg className="w-5 h-5 stroke-current fill-none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  </a>

                  <Send className="w-5 h-5 text-gray-400 cursor-pointer hover:text-blue-500 transition-colors" />
                  <PhoneCall className="w-5 h-5 text-gray-400 cursor-pointer hover:text-green-500 transition-colors" />
                </div>
              </div>

            </div>
          </div>

        </div>
      </main>
  );
}