import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Search, Calendar, User, ArrowRight } from 'lucide-react';

interface BlogPost {
  id: string;
  titleKey: string;
  excerptKey: string;
  contentKey: string;
  authorKey: string;
  dateKey: string;
  categoryKey: string;
  readTimeKey: string;
  imageUrl: string;
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    titleKey: 'blog.post1_title',
    excerptKey: 'blog.post1_excerpt',
    contentKey: 'blog.post1_content',
    authorKey: 'Dr. Eda Çağdaş',
    dateKey: '2026-06-10',
    categoryKey: 'blog.category_implant',
    readTimeKey: '5 dakika',
    imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663756469855/3txK3YRZPzEuNSumbCer5n/services-background-dXfuJbq8PeKMCdzqm5Quvt.webp'
  },
  {
    id: '2',
    titleKey: 'blog.post2_title',
    excerptKey: 'blog.post2_excerpt',
    contentKey: 'blog.post2_content',
    authorKey: 'Dr. Ahmet Kaya',
    dateKey: '2026-06-08',
    categoryKey: 'blog.category_aesthetic',
    readTimeKey: '4 dakika',
    imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663756469855/3txK3YRZPzEuNSumbCer5n/hero-dental-clinic-m76w87A6WDxYxnyBaHPGE6.webp'
  },
  {
    id: '3',
    titleKey: 'blog.post3_title',
    excerptKey: 'blog.post3_excerpt',
    contentKey: 'blog.post3_content',
    authorKey: 'Dr. Eda Çağdaş',
    dateKey: '2026-06-05',
    categoryKey: 'blog.category_health',
    readTimeKey: '6 dakika',
    imageUrl: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663756469855/3txK3YRZPzEuNSumbCer5n/testimonial-pattern-8iR2YucVKM5E2Fp2tTCFMr.webp'
  }
];

export default function Blog() {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'implant', 'aesthetic', 'health', 'orthodontic'];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = t(post.titleKey).toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || post.categoryKey.includes(selectedCategory);
    return matchesSearch && matchesCategory;
  });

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
            {t('blog.title')}
          </h1>
          <p className="text-lg text-white/80 max-w-2xl">
            {t('blog.subtitle')}
          </p>
        </div>
      </section>

      {/* Search & Filter Section */}
      <section className="py-12 border-b border-border">
        <div className="container">
          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-3 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder={t('blog.search_placeholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-accent text-accent-foreground'
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                }`}
              >
                {t(`blog.category_${category}`)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 md:py-24">
        <div className="container">
          {filteredPosts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map(post => (
                <Card
                  key={post.id}
                  className="overflow-hidden shadow-card hover-lift transition-all duration-300 cursor-pointer group"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden bg-secondary">
                    <img
                      src={post.imageUrl}
                      alt={t(post.titleKey)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
                      {t(post.categoryKey)}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2">
                      {t(post.titleKey)}
                    </h3>
                    <p className="text-muted-foreground mb-4 line-clamp-3">
                      {t(post.excerptKey)}
                    </p>

                    {/* Meta Info */}
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar size={16} />
                        <span>{post.dateKey}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <User size={16} />
                        <span>{post.authorKey}</span>
                      </div>
                      <span>{post.readTimeKey}</span>
                    </div>

                    {/* CTA */}
                    <Button
                      variant="outline"
                      className="w-full border-accent text-accent hover:bg-accent/10"
                    >
                      {t('blog.read_more')} <ArrowRight className="ml-2" size={16} />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">{t('blog.no_posts')}</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 md:py-24 bg-foreground text-white">
        <div className="container max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            {t('newsletter.title')}
          </h2>
          <p className="text-center text-white/80 mb-8">
            {t('newsletter.subtitle')}
          </p>
          <form className="flex gap-3">
            <input
              type="email"
              placeholder={t('newsletter.email_placeholder')}
              className="flex-1 px-4 py-3 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
              {t('newsletter.subscribe')}
            </Button>
          </form>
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
