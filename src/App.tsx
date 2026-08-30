import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InventorySection } from './components/InventorySection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { AboutSection } from './components/AboutSection';
import { GoogleReviews } from './components/GoogleReviews';
import { LocationSection } from './components/LocationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CarDetailsModal } from './components/CarDetailsModal';
import { TestDriveModal } from './components/TestDriveModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { MobileBottomBar } from './components/MobileBottomBar';
import { OwnerGuideModal } from './components/OwnerGuideModal';
import { CAR_INVENTORY } from './data/dealershipData';
import { Car } from './types';

export default function App() {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [testDriveCar, setTestDriveCar] = useState<Car | null>(null);
  const [isTestDriveOpen, setIsTestDriveOpen] = useState(false);
  const [isOwnerGuideOpen, setIsOwnerGuideOpen] = useState(false);

  // Handle viewing car details
  const handleViewDetails = (car: Car) => {
    setSelectedCar(car);
  };

  // Handle opening test drive modal
  const handleOpenTestDrive = (car?: Car) => {
    setTestDriveCar(car || null);
    setIsTestDriveOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0B0F17] text-slate-100 flex flex-col font-sans selection:bg-amber-400 selection:text-black">
      {/* Sticky Header Navigation */}
      <Navbar onOpenTestDrive={() => handleOpenTestDrive()} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Automotive Hero Section */}
        <Hero
          totalCarsCount={CAR_INVENTORY.length}
          onBrowseCarsClick={() => {
            const el = document.getElementById('inventory');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Used Car Inventory Section */}
        <InventorySection
          cars={CAR_INVENTORY}
          onViewDetails={handleViewDetails}
        />

        {/* Why Choose HS CARS Section */}
        <WhyChooseUs />

        {/* About HS CARS Jagdalpur & Bastar Region */}
        <AboutSection />

        {/* 5.0 Star Google Reviews Section */}
        <GoogleReviews />

        {/* Dealership Showroom Location & Map */}
        <LocationSection />

        {/* Contact Us & Enquiry Form Section */}
        <ContactSection />
      </main>

      {/* Website Footer */}
      <Footer onOpenOwnerGuide={() => setIsOwnerGuideOpen(true)} />

      {/* Floating Bottom-Right WhatsApp Button */}
      <FloatingWhatsApp />

      {/* Mobile Sticky Quick Action Bar */}
      <MobileBottomBar onOpenTestDrive={() => handleOpenTestDrive()} />

      {/* Car Details Modal / Page View */}
      {selectedCar && (
        <CarDetailsModal
          car={selectedCar}
          onClose={() => setSelectedCar(null)}
          onBookTestDrive={(car) => handleOpenTestDrive(car)}
        />
      )}

      {/* Test Drive Scheduling Modal */}
      <TestDriveModal
        isOpen={isTestDriveOpen}
        selectedCar={testDriveCar}
        onClose={() => {
          setIsTestDriveOpen(false);
          setTestDriveCar(null);
        }}
      />

      {/* Dealership Owner Edit Guide Modal */}
      <OwnerGuideModal
        isOpen={isOwnerGuideOpen}
        onClose={() => setIsOwnerGuideOpen(false)}
      />
    </div>
  );
}
