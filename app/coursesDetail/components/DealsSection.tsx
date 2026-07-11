export default function DealsSection() {
  return (
<section className="deals-section-wrapper h-[590px] flex items-center justify-center mx-auto px-4 sm:px-8 lg:px-[173px]">
  <div className="deals-inner-container w-full h-full flex flex-col justify-between">
    
    {/* HEADER ROW: Title & See All */}
    <div className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
      <h2 className="deals-main-title">
        Top Education offers and deals are listed here
      </h2>
      <a href="#" className="deals-see-all-btn font-semibold hover:underline self-end sm:self-auto">
        See all
      </a>
    </div>

    {/* 3 CARDS LAYOUT GRID */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center w-full mb-2">
      {[1, 2, 3].map((index) => (
        <div key={index} className="deal-custom-card w-full group cursor-pointer">
          
          {/* Background Image Layer */}
          <img 
            src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&q=80" 
            alt="Instructor smiling background" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Dark Professional Overlay Gradient */}
          <div className="deal-card-overlay absolute inset-0 z-10"></div>

          {/* Foreground UI Components */}
          <div className="absolute inset-0 z-20 p-8 flex flex-col justify-between items-start">
            
            {/* Red Discount tag badge */}
            <div className="deal-red-tag text-white px-5 py-3 shadow-md">
              50%
            </div>

            {/* Bottom Content Group */}
            <div className="flex flex-col gap-4">
              <h3 className="deal-card-title uppercase">
                FOR INSTRUCTORS
              </h3>
              <p className="deal-card-desc max-w-[320px]">
                TOTC’s school management software helps traditional and online schools manage scheduling,
              </p>
            </div>

          </div>

        </div>
      ))}
    </div>

  </div>
</section>
);
}