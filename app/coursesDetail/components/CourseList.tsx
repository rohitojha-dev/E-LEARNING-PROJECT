 
 export default function CourseList(){
  return (
<section className="courses-section-wrapper h-[946px] flex flex-col items-center justify-center mx-auto px-4">
  <div className="courses-inner-container w-full h-auto lg:h-[712px] flex flex-col justify-between px-0 sm:px-4 lg:px-[139px]">
    
    {/* Header Row */}
    <div className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
      <h2 className="courses-main-title w-full max-w-[399px]">
        Get choice of your course
      </h2>
      <a href="#" className="courses-see-all-btn font-semibold hover:underline self-end sm:self-auto">
        See all
      </a>
    </div>

    {/* 4 Cards Responsive Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center w-full mb-4">
      {[
        { id: 1, image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&q=80" },
        { id: 2, image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500&q=80" },
        { id: 3, image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&q=80" },
        { id: 4, image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500&q=80" }
      ].map((card) => (
        <div key={card.id} className="course-custom-card w-full p-5 flex flex-col justify-between shadow-sm transition-transform duration-300 hover:scale-[1.02]">
          
          <div>
            <div className="h-[220px] sm:h-[250px] w-full rounded-[16px] overflow-hidden mb-4 shadow-inner">
              <img src={card.image} alt="Course Thumbnail" className="w-full h-full object-cover" />
            </div>
            
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs text-gray-400 font-medium tracking-wide">Design</span>
              <span className="text-xs text-gray-400 font-medium tracking-wide">3 Month</span>
            </div>
            
            <h3 className="course-card-title text-xl font-bold leading-snug mb-3">
              AWS Certified solutions Architect
            </h3>
            
            <p className="course-card-desc text-sm font-normal leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            </p>
          </div>

          <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80" 
                alt="Lina" 
                className="w-8 h-8 rounded-full object-cover bg-gray-100" 
              />
              <span className="text-sm font-medium text-[#252641]">Lina</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-400 line-through font-normal">$100</span>
              <span className="text-lg font-bold text-[#49BBBD]">$80</span>
            </div>
          </div>

        </div>
      ))}
    </div>

  </div>
</section>
  );
}