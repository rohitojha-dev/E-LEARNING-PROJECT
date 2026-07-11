
export default function FeatureSection() {
  return (
   

<section className="feature-section-wrapper h-[512px] flex items-center justify-center mx-auto px-4 sm:px-8 lg:px-[187px]">
  <div className="feature-inner-container w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
    
    {/* LEFT COLUMN: TEXT CONTENT */}
    <div className="w-full lg:w-[45%] flex flex-col relative">
      
      {/* Decorative Top Left Dotted Line and Green Circle */}
      <div className="absolute -top-10 -left-6 w-10 h-10 bg-[#33EFA0]/40 rounded-full blur-[2px] hidden sm:block"></div>
      <div className="absolute -top-16 left-12 w-[1px] h-16 border-l-2 border-dashed border-[#29B6F6]/60 hidden sm:block"></div>

      <h2 className="feature-heading mb-6 max-w-[655px]">
        Everything you can do in a physical classroom, <span className="feature-heading-highlight">you can do with TOTC</span>
      </h2>
      
      <p className="feature-desc mb-8 max-w-[560px]">
        TOTC's school management software helps traditional and online schools manage scheduling, attendance, payments and virtual classrooms all in one secure cloud-based system.
      </p>

      <div className="flex items-center">
        <a href="#" className="feature-link underline hover:text-[#49BBBD] transition-colors relative tracking-wide">
          Learn more
        </a>
      </div>

      {/* Small Decorative Accent Circle */}
      <div className="absolute right-4 bottom-4 w-4 h-4 bg-[#33EFA0] rounded-full hidden lg:block"></div>
    </div>

    {/* RIGHT COLUMN: VIDEO/IMAGE OVERLAY COMPONENT */}
    <div className="w-full lg:w-[50%] flex items-center justify-center relative">
      
      {/* Background Decorative Shapes */}
      {/* Top Left Blue Bracket Shape */}
      <div className="shape-blue-corner absolute -top-4 -left-4 w-[120px] h-[120px] z-0"></div>
      
      {/* Bottom Right Green Bracket Shape */}
      <div className="shape-green-corner absolute -bottom-4 -right-4 w-[200px] h-[150px] z-0"></div>

      {/* Main Image Container */}
      <div className="w-full h-[280px] sm:h-[380px] md:h-[410px] relative rounded-[24px] overflow-hidden shadow-lg z-10 bg-white border border-gray-100">
        <img 
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&q=80" 
          alt="Students in a classroom using laptops" 
          className="w-full h-full object-cover"
        />
        
        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/5">
          <button className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform duration-200 group">
            {/* Play Triangle Icon */}
            <svg 
              className="w-6 h-6 sm:w-8 sm:h-8 text-[#29B6F6] fill-current translate-x-0.5 group-hover:text-[#49BBBD] transition-colors" 
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>
      </div>

    </div>

  </div>
</section> 
    
    );
}

