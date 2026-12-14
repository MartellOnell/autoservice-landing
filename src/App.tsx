import { useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AdvantagesSection } from './components/AdvantagesSection';
import { ArticlesSection } from './components/ArticlesSection';
import { CallbackFormSection } from './components/CallbackFormSection';
import { ContactsSection } from './components/ContactsSection';
import { FooterSection } from './components/FooterSection';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { MobileHeader } from './components/MobileHeader';
import { ActiveModal, Modals } from './components/Modals';
import { ReviewBanner } from './components/ReviewBanner';
import { SearchSection } from './components/SearchSection';
import { ServicesSection } from './components/ServicesSection';
import { TekhosmotrSection } from './components/TekhosmotrSection';
import { UsefulServicesSection } from './components/UsefulServicesSection';
import { VacanciesBanner } from './components/VacanciesBanner';
import { SERVICES } from './data/siteData';

export function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SERVICES;
    return SERVICES.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.price.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const scrollToServices = () => {
    const el = document.getElementById('services');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="page-wrapper">
      <MobileHeader />
      <main>
        <HeroSection />
        <VacanciesBanner onOpenVacancies={() => setActiveModal({ type: 'vacancies' })} />
        <SearchSection
          query={searchQuery}
          onQueryChange={setSearchQuery}
          onSearchSubmit={scrollToServices}
        />
        <ServicesSection
          services={filteredServices}
          searchQuery={searchQuery}
          onResetSearch={() => setSearchQuery('')}
          onSelectService={(service) => setActiveModal({ type: 'service', service })}
          onBookService={(serviceName) =>
            setActiveModal({ type: 'booking', serviceName })
          }
        />
        <TekhosmotrSection />
        <AboutSection />
        <GallerySection
          onOpenImage={(index) => setActiveModal({ type: 'gallery', index })}
        />
        <UsefulServicesSection
          onBookService={(serviceName) =>
            setActiveModal({ type: 'booking', serviceName })
          }
        />
        <ArticlesSection
          onSelectArticle={(article) => setActiveModal({ type: 'article', article })}
        />
        <AdvantagesSection />
        <ReviewBanner onOpenReview={() => setActiveModal({ type: 'review' })} />
        <CallbackFormSection />
        <ContactsSection />
      </main>
      <FooterSection
        onOpenVacancies={() => setActiveModal({ type: 'vacancies' })}
        onOpenReview={() => setActiveModal({ type: 'review' })}
        onBookService={(serviceName) =>
          setActiveModal({ type: 'booking', serviceName })
        }
      />
      <Modals
        modal={activeModal}
        onClose={() => setActiveModal(null)}
        onSwitchToBooking={(serviceName) =>
          setActiveModal({ type: 'booking', serviceName })
        }
        onChangeGalleryIndex={(index) => setActiveModal({ type: 'gallery', index })}
      />
    </div>
  );
}

export default App;
