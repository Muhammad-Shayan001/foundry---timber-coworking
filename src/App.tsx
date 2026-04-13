import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SpaceGallery } from './components/SpaceGallery';
import { BookingCalendar } from './components/BookingCalendar';
import { FloorplanInteractive } from './components/FloorplanInteractive';
import { MembershipTiers } from './components/MembershipTiers';
import { FounderStory } from './components/FounderStory';
import { SpecsGrid } from './components/SpecsGrid';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { TourModal } from './components/TourModal';
import { Space } from './data/spacesData';

export default function App() {
  const [selectedSpaceForBooking, setSelectedSpaceForBooking] = useState<Space | null>(null);
  const [isTourModalOpen, setIsTourModalOpen] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<{
    space: Space;
    date: string;
    selectedSlots: string[];
    addOns: string[];
    attendees: number;
    totalAmount: number;
  } | null>(null);

  const handleSelectSpace = (space: Space) => {
    setSelectedSpaceForBooking(space);
    // Scroll down to the booking calendar
    const calendarElement = document.getElementById('booking-calendar');
    if (calendarElement) {
      calendarElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenBookingModal = () => {
    const calendarElement = document.getElementById('booking-calendar');
    if (calendarElement) {
      calendarElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F1EC] text-[#2B2620] selection:bg-[#D97706] selection:text-white font-sans-body">
      {/* Header */}
      <Header
        onOpenBooking={handleOpenBookingModal}
        onOpenTour={() => setIsTourModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Asymmetric Architectural Hero */}
        <Hero
          onOpenBooking={handleOpenBookingModal}
          onOpenTour={() => setIsTourModalOpen(true)}
        />

        {/* Space Gallery with Real Specs */}
        <SpaceGallery onSelectSpaceForBooking={handleSelectSpace} />

        {/* Signature Element: Interactive CAD Floorplan Hotspots */}
        <FloorplanInteractive onSelectSpace={handleSelectSpace} />

        {/* Interactive Calendar & Time-Slot Booking Engine */}
        <BookingCalendar
          initialSelectedSpace={selectedSpaceForBooking}
          onConfirmBooking={(bookingDetails) => setConfirmedBooking(bookingDetails)}
        />

        {/* Transparent Membership Tiers */}
        <MembershipTiers
          onOpenTour={() => setIsTourModalOpen(true)}
          onOpenBooking={handleOpenBookingModal}
        />

        {/* Genuine 1924 Foundry Restoration Story */}
        <FounderStory />

        {/* Building Technical Specifications Grid */}
        <SpecsGrid />

        {/* Real Operations FAQ */}
        <FAQSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Modals */}
      <BookingModal
        isOpen={confirmedBooking !== null}
        onClose={() => setConfirmedBooking(null)}
        bookingData={confirmedBooking}
      />

      <TourModal
        isOpen={isTourModalOpen}
        onClose={() => setIsTourModalOpen(false)}
      />
    </div>
  );
}
