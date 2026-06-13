import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  id: string;
  questionKey: string;
  answerKey: string;
  categoryKey: string;
}

const faqItems: FAQItem[] = [
  {
    id: '1',
    questionKey: 'faq.q1',
    answerKey: 'faq.a1',
    categoryKey: 'faq.category_implant'
  },
  {
    id: '2',
    questionKey: 'faq.q2',
    answerKey: 'faq.a2',
    categoryKey: 'faq.category_implant'
  },
  {
    id: '3',
    questionKey: 'faq.q3',
    answerKey: 'faq.a3',
    categoryKey: 'faq.category_aesthetic'
  },
  {
    id: '4',
    questionKey: 'faq.q4',
    answerKey: 'faq.a4',
    categoryKey: 'faq.category_aesthetic'
  },
  {
    id: '5',
    questionKey: 'faq.q5',
    answerKey: 'faq.a5',
    categoryKey: 'faq.category_health'
  },
  {
    id: '6',
    questionKey: 'faq.q6',
    answerKey: 'faq.a6',
    categoryKey: 'faq.category_health'
  }
];

export default function FAQ() {
  const { t } = useLanguage();
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setOpenItems(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const categories = ['all', 'implant', 'aesthetic', 'health'];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <span className="text-xl font-bold text-foreground">Klinik AURA</span>
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
            {t('header.appointment')}
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-foreground to-foreground/90 text-white">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {t('faq.title')}
          </h1>
          <p className="text-lg text-white/80 max-w-2xl">
            {t('faq.subtitle')}
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16 md:py-24">
        <div className="container max-w-3xl">
          <div className="space-y-4">
            {faqItems.map(item => (
              <Card
                key={item.id}
                className="overflow-hidden shadow-card hover:shadow-lg transition-shadow duration-300"
              >
                <button
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-secondary/50 transition-colors duration-300"
                >
                  <div className="text-left">
                    <h3 className="text-lg font-semibold text-foreground">
                      {t(item.questionKey)}
                    </h3>
                    <span className="text-sm text-accent mt-1 inline-block">
                      {t(item.categoryKey)}
                    </span>
                  </div>
                  <ChevronDown
                    size={24}
                    className={`text-accent transition-transform duration-300 flex-shrink-0 ml-4 ${
                      openItems.includes(item.id) ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openItems.includes(item.id) && (
                  <div className="px-6 py-4 border-t border-border bg-secondary/20 animate-in fade-in slide-in-from-top-2 duration-300">
                    <p className="text-foreground leading-relaxed">
                      {t(item.answerKey)}
                    </p>
                  </div>
                )}
              </Card>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="mt-16 p-8 bg-accent/10 rounded-lg text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              {t('faq.contact_title')}
            </h3>
            <p className="text-muted-foreground mb-6">
              {t('faq.contact_subtitle')}
            </p>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
              {t('faq.contact_button')}
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container text-center text-white/60">
          <p>&copy; 2026 Klinik AURA. {t('footer.copyright')}</p>
        </div>
      </footer>
    </div>
  );
}
