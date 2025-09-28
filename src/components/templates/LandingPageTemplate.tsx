import Navigation from "../molecules/Navigation";
import Hero from "../organisms/Hero";
import Features from "../organisms/Features";
import Stats from "../organisms/Stats";
import Footer from "../organisms/Footer";

const LandingPageTemplate = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <Features />
        <Stats />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPageTemplate;
