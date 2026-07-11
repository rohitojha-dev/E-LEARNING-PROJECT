// Sahi format:
import Header from './components/Header';
import Footer from './components/Footer';
import CourseBanner from './components/CourseBanner';
import CourseContent from './components/CourseContent';
import FeatureSection from './FeatureSection';
import BuyCard from './components/BuyCard';      

import CourseList from './components/CourseList';
import DealsSection from './components/DealsSection';

import './globals.css';

export default function Home() {
  return (
    <div className="bg-[#FAFAFA] min-h-screen">
      {/* 1. Top Header */}
      <Header />

      {/* 2. Main Content Area */}
      <main className="flex flex-col gap-12">
        {/* Banner aur Baki content ka flow */}
        <CourseContent /> 
        
        {/* 3. Extra Sections */}
    
        <CourseList />
        <FeatureSection />
        <DealsSection />
        
      </main>

      {/* 4. Bottom Footer */}
      <Footer />
    </div>
  );
}