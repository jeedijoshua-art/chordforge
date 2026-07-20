import Navbar from '../../components/landing/Navbar';
import Hero from '../../components/landing/Hero';
import Workflow from '../../components/landing/Workflow';
import FeatureGrid from '../../components/landing/FeatureGrid';
import ProductShowcase from '../../components/landing/ProductShowcase';
import Statistics from '../../components/landing/Statistics';
import Comparison from '../../components/landing/Comparison';
import CTA from '../../components/landing/CTA';
import Footer from '../../components/landing/Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-transparent text-white font-sans selection:bg-primary/30">
      <Navbar />
      <main>
        <Hero />
        <Workflow />
        <FeatureGrid />
        <ProductShowcase />
        <Statistics />
        <Comparison />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
