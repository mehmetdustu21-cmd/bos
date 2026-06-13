import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Star, Smile, Zap, Shield, Users, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { openWhatsApp } from '@/lib/whatsapp';

// Asset URLs from webdev storage
const HERO_BG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663756469855/3txK3YRZPzEuNSumbCer5n/hero-dental-clinic-m76w87A6WDxYxnyBaHPGE6.webp';
const SERVICES_BG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663756469855/3txK3YRZPzEuNSumbCer5n/services-background-dXfuJbq8PeKMCdzqm5Quvt.webp';
const LOGO = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663756469855/3txK3YRZPzEuNSumbCer5n/logo-aura-gRJa4EXgYuDYtZQyfwJUyT.webp';
const TESTIMONIAL_BG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663756469855/3txK3YRZPzEuNSumbCer5n/testimonial-pattern-8iR2YucVKM5E2Fp2tTCFMr.webp';

interface Testimonial {
  nameKey: string;
  titleKey: string;
  textKey: string;
  rating: number;
  countryKey: string;
}

const testimonials: Testimonial[] = [
  {
    nameKey: 'Sarah Johnson',
    titleKey: 'testimonials.sarah_title',
    textKey: 'testimonials.sarah',
    rating: 5,
    countryKey: 'testimonials.sarah_country'
  },
  {
    nameKey: 'Marcus Weber',
    titleKey: 'testimonials.marcus_title',
    textKey: 'testimonials.marcus',
    rating: 5,
    countryKey: 'testimonials.marcus_country'
  },
  {
    nameKey: 'Emma Rodriguez',
    titleKey: 'testimonials.emma_title',
    textKey: 'testimonials.emma',
    rating: 5,
    countryKey: 'testimonials.emma_country'
  },
  {
    nameKey: 'David Chen',
    titleKey: 'testimonials.david_title',
    textKey: 'testimonials.david',
    rating: 5,
    countryKey: 'testimonials.david_country'
  }
];

const serviceKeys = [
  {
    icon: Smile,
    titleKey: 'services.smile',
    descKey: 'services.smile_desc'
  },
  {
    icon: Zap,
    titleKey: 'services.implant',
    descKey: 'services.implant_desc'
  },
  {
    icon: Shield,
    titleKey: 'services.laminate',
    descKey: 'services.laminate_desc'
  },
  {
    icon: Users,
    titleKey: 'services.ortho',
    descKey: 'services.ortho_desc'
  },
  {
    icon: Star,
    titleKey: 'services.zircon',
    descKey: 'services.zircon_desc'
  },
  {
    icon: Shield,
    titleKey: 'services.cleaning',
    descKey: 'services.cleaning_desc'
  }
];

function Counter({ target, label }: { target: number; label: string }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById(`counter-${label}`);
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [isVisible, label]);

  useEffect(() => {
    if (!isVisible) return;

    let current = 0;
    const increment = target / 30;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 30);

    return () => clearInterval(timer);
  }, [isVisible, target]);

  return (
    <div id={`counter-${label}`} className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-accent mb-2">{count}+</div>
      <p className="text-muted-foreground text-sm md:text-base">{label}</p>
    </div>
  );
}

function TestimonialCard({ testimonial, index }: { testimonial: Testimonial; index: number }) {
  const { t } = useLanguage();
  return (
    <Card
      className="p-6 shadow-card hover-lift min-w-[300px] md:min-w-[350px]"
      style={{
        animation: `fadeInUp 0.6s ease-out ${index * 100}ms both`
      }}
    >
      <div className="flex gap-1 mb-4">
            {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={`star-${i}`} size={16} className="fill-accent text-accent" />
        ))}
      </div>
      <p className="text-foreground mb-4 leading-relaxed">"{t(testimonial.textKey)}"</p>
      <div className="border-t border-border pt-4">
        <p className="font-semibold text-foreground">{testimonial.nameKey}</p>
        <p className="text-sm text-muted-foreground">{t(testimonial.titleKey)}</p>
        <p className="text-xs text-accent mt-1">{t(testimonial.countryKey)}</p>
      </div>
    </Card>
  );
}

export default function Home() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-background" key={`home-${t('header.services')}`}>
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <img src={LOGO} alt="Klinik AURA" className="w-10 h-10" />
            <span className="text-xl font-bold text-foreground">Klinik AURA</span>
          </div>
          <nav className="hidden md:flex gap-8">
            <a href="#services" className="text-foreground hover-gold transition-colors duration-300">{t('header.services')}</a>
            <a href="#testimonials" className="text-foreground hover-gold transition-colors duration-300">{t('header.testimonials')}</a>
            <a href="#contact" className="text-foreground hover-gold transition-colors duration-300">{t('header.contact')}</a>
          </nav>
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <Button 
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
              onClick={() => openWhatsApp(t('whatsapp.greeting'))}
            >
              {t('header.appointment')}
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${HERO_BG}')`,
            backgroundPosition: 'center'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
        <div className="relative h-full flex items-center">
          <div className="container">
            <div className="max-w-2xl animate-fade-in-up">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                {t('hero.title1')}<br />
                <span className="text-accent">{t('hero.title2')}</span>
              </h1>
              <p className="text-lg text-white/90 mb-8 leading-relaxed">
                {t('hero.description')}
              </p>
              <div className="flex gap-4">
                <Button 
                  size="lg" 
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  onClick={() => openWhatsApp(t('whatsapp.greeting'))}
                >
                  {t('hero.cta1')} <ArrowRight className="ml-2" size={20} />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  {t('hero.cta2')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-secondary/50 to-background">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <Counter target={500} label={t('stats.patients')} />
            <Counter target={15} label={t('stats.experience')} />
            <Counter target={2} label={t('stats.doctors')} />
            <Counter target={6} label={t('stats.services')} />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-28 relative">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url('${SERVICES_BG}')`,
            backgroundSize: 'cover'
          }}
        />
        <div className="container relative z-10">
          <div className="text-center mb-16">
            <h2 className="mb-4">
              {t('services.title')}
              <div className="underline-gold mx-auto mt-3" />
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('services.subtitle')}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {serviceKeys.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card
                  key={index}
                  className="p-8 shadow-card hover-lift"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${index * 100}ms both`
                  }}
                >
                  <Icon className="w-12 h-12 text-accent mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-3">{t(service.titleKey)}</h3>
                  <p className="text-muted-foreground leading-relaxed">{t(service.descKey)}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        id="testimonials"
        className="py-20 md:py-28 relative"
        style={{
          backgroundImage: `url('${TESTIMONIAL_BG}')`,
          backgroundSize: 'cover',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-white/95" />
        <div className="container relative z-10">
          <div className="text-center mb-16">
            <h2 className="mb-4">
              {t('testimonials.title')}
              <div className="underline-gold mx-auto mt-3" />
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('testimonials.subtitle')}
            </p>
          </div>
          <div className="flex overflow-x-auto gap-6 pb-4 -mx-4 px-4">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Before/After Gallery Section */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-background to-secondary/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="mb-4">
              {t('results.title')}
              <div className="underline-gold mx-auto mt-3" />
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('results.subtitle')}
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((item) => (
              <div key={`result-${item}`} className="group cursor-pointer">
                <div className="relative h-80 bg-gradient-to-br from-secondary to-accent/20 rounded-lg overflow-hidden shadow-card hover-lift">
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                    <div className="text-center">
                      <Smile className="w-16 h-16 mx-auto mb-4 text-accent" />
                      <p>{t('results.example')} {item}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact/Form Section */}
      <section id="contact" className="py-20 md:py-28 bg-gradient-to-br from-foreground to-foreground/90">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-white mb-4">
                {t('contact.title')}
                <div className="underline-gold mx-auto mt-3" />
              </h2>
              <p className="text-white/80">
                {t('contact.subtitle')}
              </p>
            </div>

            <Card className="p-8 shadow-card">
              {submitted ? (
                <div className="text-center py-8 animate-scale-in">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{t('contact.success_title')}</h3>
                  <p className="text-muted-foreground">{t('contact.success_msg')}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">{t('contact.name')}</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300"
                        placeholder={t('contact.name_placeholder')}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">{t('contact.email')}</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300"
                        placeholder={t('contact.email_placeholder')}
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">{t('contact.phone')}</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300"
                        placeholder={t('contact.phone_placeholder')}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">{t('contact.service')}</label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300"
                      >
                        <option value="">{t('contact.service_placeholder')}</option>
                        {serviceKeys.map((s, i) => (
                          <option key={i} value={t(s.titleKey)}>{t(s.titleKey)}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">{t('contact.message')}</label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300 resize-none"
                      placeholder={t('contact.message_placeholder')}
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-3 text-base"
                  >
                    {t('contact.submit')} <ArrowRight className="ml-2" size={20} />
                  </Button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={LOGO} alt="Klinik AURA" className="w-8 h-8" />
                <span className="text-lg font-bold">Klinik AURA</span>
              </div>
              <p className="text-white/70">{t('footer.description')}</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">{t('footer.contact_title')}</h4>
              <p className="text-white/70 mb-2">{t('footer.location')}</p>
              <p className="text-white/70 mb-2">{t('footer.phone')}</p>
              <p className="text-white/70">{t('footer.email')}</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">{t('footer.hours_title')}</h4>
              <p className="text-white/70 mb-2">{t('footer.hours_weekday')}</p>
              <p className="text-white/70 mb-2">{t('footer.hours_saturday')}</p>
              <p className="text-white/70">{t('footer.hours_sunday')}</p>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center text-white/60">
            <p>{t('footer.copyright')}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
