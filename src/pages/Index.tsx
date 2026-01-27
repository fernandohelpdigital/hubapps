import Header from '@/components/Header';
import Hero from '@/components/Hero';
import AppsGrid from '@/components/AppsGrid';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <AppsGrid />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
