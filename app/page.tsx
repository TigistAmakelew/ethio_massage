import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import AboutSection from '@/components/AboutSection';
import BookingForm from '@/components/BookingForm';
import Contact from '@/components/Contact'; 
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <AboutSection />
        <BookingForm />
        <Contact />
      </main>
      <Footer />
    </>
  );
}