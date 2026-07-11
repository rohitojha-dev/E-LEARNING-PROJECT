export default function Footer() {
  return (
<footer className="footer-wrapper flex flex-col items-center justify-between py-[60px] px-4 mx-auto text-white">
  
  {/* TOP ROW: Logo & Slogan */}
  {/* TOP ROW: Logo & Slogan */}
<div className="flex items-center justify-center gap-8 mt-6">
  
  {/* YE WALA LOGO SECTION REPLACE KARO */}
  <div className="flex items-center gap-3">
    <div className="logo-container-wrapper">
      <div className="diamond-shape"></div>
      <span className="totc-text">TOTC</span>
    </div>
  </div>

  {/* Vertical Divider Line */}
  <div className="w-[1px] h-[48px] bg-[#62637C]" />

  {/* Slogan Text */}
  <div className="text-[22px] font-medium leading-tight text-left tracking-wide max-w-[150px] text-white">
    Virtual Class <br />
    <span className="font-light text-gray-300">for Zoom</span>
  </div>
</div>
  {/* MIDDLE ROW: Subscribe */}
  <div className="flex flex-col items-center w-full max-w-[540px] gap-6 my-10">
    <label className="text-[26px] font-medium tracking-wide text-[#B2B3CF]">
      Subscribe to get our Newsletter
    </label>
    
    <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
      <input 
        type="email" 
        placeholder="Your Email" 
        className="footer-input-field"
      />
      <button className="footer-subscribe-btn shadow-md">
        Subscribe
      </button>
    </div>
  </div>

  {/* BOTTOM ROW: Links & Copyright */}
  <div className="flex flex-col items-center gap-4">
    <div className="flex items-center gap-4 text-[18px] text-[#B2B3CF] font-normal">
      <a href="#" className="hover:text-white transition-colors">Careers</a>
      <span className="text-[#62637C]">|</span>
      <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
      <span className="text-[#62637C]">|</span>
      <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
    </div>

    <p className="text-[16px] text-[#A0A1BA] tracking-wide font-light">
      © 2021 Class Technologies Inc.
    </p>
  </div>
</footer>
  );
}
