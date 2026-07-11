

export default function CourseBanner() {
  return (
    <div className="w-full h-[220px] sm:h-[300px] md:h-[400px] relative rounded-2xl overflow-hidden shadow-md">
      <img 
        src="https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?q=80&w=1500" 
        alt="Course Main Banner" 
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/10"></div>
    </div>
  );
}