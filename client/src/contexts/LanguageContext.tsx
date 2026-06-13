import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'tr' | 'en' | 'de' | 'ru';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations = {
  tr: {
    // Header & Navigation
    'header.services': 'Hizmetler',
    'header.testimonials': 'Hasta Yorumları',
    'header.contact': 'İletişim',
    'header.appointment': 'Randevu Al',

    // Hero Section
    'hero.title1': 'Gülüşünüz,',
    'hero.title2': 'Tasarımımız',
    'hero.description': 'Uluslararası standartlarda premium diş tedavisi. Doktor sahipli, butik klinik. İngiltere, ABD ve Avrupa\'dan hastalar güvenle bize geliyor.',
    'hero.cta1': 'Ücretsiz Teklif Al',
    'hero.cta2': 'Hakkımızda',

    // Stats
    'stats.patients': 'Mutlu Hasta',
    'stats.experience': 'Yıl Deneyim',
    'stats.doctors': 'Uzman Doktor',
    'stats.services': 'Hizmet Alanı',

    // Services Section
    'services.title': 'Hizmetlerimiz',
    'services.subtitle': 'Diş sağlığınızın her yönü için kapsamlı ve modern tedavi seçenekleri',
    'services.smile': 'Gülüş Tasarımı',
    'services.smile_desc': 'Estetik ve fonksiyonelliği birleştiren kişiye özel gülüş tasarımı.',
    'services.implant': 'İmplant Tedavisi',
    'services.implant_desc': 'Dünya standartlarında implant teknolojisi ve uzman doktor ekibi.',
    'services.laminate': 'Laminat Veneer',
    'services.laminate_desc': 'Doğal görünümlü, dayanıklı laminat veneer uygulamaları.',
    'services.ortho': 'Ortodontik Tedavi',
    'services.ortho_desc': 'Modern tekniklerle hızlı ve etkili diş hizalama tedavisi.',
    'services.zircon': 'Zirkonyum Kron',
    'services.zircon_desc': 'Biyouyumlu ve estetik zirkonyum kron uygulamaları.',
    'services.cleaning': 'Diş Temizliği',
    'services.cleaning_desc': 'Profesyonel diş temizliği ve ağız sağlığı danışmanlığı.',

    // Testimonials Section
    'testimonials.title': 'Hasta Yorumları',
    'testimonials.subtitle': 'Uluslararası hastalarımızdan gelen gerçek yorumlar',
    'testimonials.sarah': 'Klinik AURA\'da aldığım hizmet harika. Doktor Çağdaş çok profesyonel ve samimi. Sonuç beklediğimden çok daha iyi.',
    'testimonials.marcus': 'Uluslararası standartlarda hizmet. Ekip çok ilgili ve tedavi süreci boyunca her zaman yanımda hissettim.',
    'testimonials.emma': 'Zeytinburnu\'daki en iyi klinik. Teknoloji ve insan dokunuşu mükemmel şekilde birleştirilmiş.',
    'testimonials.david': 'Çok memnunum. Doktor Eda\'nın yaklaşımı çok profesyonel ve hastaya odaklı. Tavsiye ederim.',
    'testimonials.sarah_title': 'Implant Tedavisi',
    'testimonials.marcus_title': 'Gülüş Tasarımı',
    'testimonials.emma_title': 'Zirkonyum Kron',
    'testimonials.david_title': 'Ortodontik Tedavi',
    'testimonials.sarah_country': 'İngiltere',
    'testimonials.marcus_country': 'Almanya',
    'testimonials.emma_country': 'İspanya',
    'testimonials.david_country': 'ABD',

    // Results Section
    'results.title': 'Tedavi Sonuçları',
    'results.subtitle': 'Gerçek hasta örnekleri - Gizlilik ve etik kurallarına uygun olarak paylaşılmıştır',
    'results.example': 'Tedavi Örneği',

    // Contact Section
    'contact.title': 'Ücretsiz Teklif Al',
    'contact.subtitle': 'Tedavi planınız hakkında detaylı bilgi almak için formu doldurun',
    'contact.name': 'Ad Soyad',
    'contact.name_placeholder': 'Adınız',
    'contact.email': 'E-posta',
    'contact.email_placeholder': 'email@example.com',
    'contact.phone': 'Telefon',
    'contact.phone_placeholder': '+90 5XX XXX XXXX',
    'contact.service': 'Hizmet',
    'contact.service_placeholder': 'Seçiniz',
    'contact.message': 'Mesaj',
    'contact.message_placeholder': 'Tedavi hakkında sorularınız...',
    'contact.submit': 'Teklif Al',
    'contact.success_title': 'Başarıyla Gönderildi!',
    'contact.success_msg': 'Kısa süre içinde sizinle iletişime geçeceğiz.',

    // Footer
    'footer.description': 'Premium diş tedavisi, uluslararası standartlarda.',
    'footer.contact_title': 'İletişim',
    'footer.location': 'Zeytinburnu, İstanbul',
    'footer.phone': '+90 (212) XXX XXXX',
    'footer.email': 'info@clinicaura.com',
    'footer.hours_title': 'Saatler',
    'footer.hours_weekday': 'Pazartesi - Cuma: 09:00 - 18:00',
    'footer.hours_saturday': 'Cumartesi: 10:00 - 16:00',
    'footer.hours_sunday': 'Pazar: Kapalı',
    'footer.copyright': '© 2026 Klinik AURA. Tüm hakları saklıdır.',
    
    // WhatsApp Messages
    'whatsapp.greeting': 'Merhaba! Klinik AURA\'dan randevu almak istiyorum.',
    
    // Blog
    'blog.title': 'Diş Sağlığı Blogu',
    'blog.subtitle': 'Diş sağlığı hakkında uzman tavsiyeleri, tedavi rehberleri ve sık sorulan sorular',
    'blog.search_placeholder': 'Blog yazılarında ara...',
    'blog.category_all': 'Tümü',
    'blog.category_implant': 'İmplant',
    'blog.category_aesthetic': 'Estetik',
    'blog.category_health': 'Sağlık',
    'blog.category_orthodontic': 'Ortodontik',
    'blog.read_more': 'Devamını Oku',
    'blog.no_posts': 'Yazı bulunamadı',
    'blog.post1_title': 'İmplant Tedavisi: Eksiksiz Rehber',
    'blog.post1_excerpt': 'Diş implantı nedir, nasıl yapılır ve iyileşme süreci hakkında bilmeniz gereken her şey.',
    'blog.post1_content': 'Diş implantı, kaybedilen dişin yerine konulan yapay bir diş köküdür...',
    'blog.post2_title': 'Gülüş Tasarımı ile Özgüveninizi Artırın',
    'blog.post2_excerpt': 'Modern gülüş tasarımı teknikleri ve estetik diş hekimliğinin sunduğu olanaklar.',
    'blog.post2_content': 'Güzel bir gülüş, sadece estetik değil, aynı zamanda psikolojik etkisi de vardır...',
    'blog.post3_title': 'Diş Sağlığını Korumak İçin 7 Altın Kural',
    'blog.post3_excerpt': 'Uzman doktorlardan diş sağlığını korumak için pratik ipuçları ve öneriler.',
    'blog.post3_content': 'Diş sağlığı, genel sağlığın önemli bir parçasıdır...',
    
    // Newsletter
    'newsletter.title': 'Diş Sağlığı İpuçlarını Alın',
    'newsletter.subtitle': 'Haftalık olarak diş sağlığı hakkında uzman tavsiyeleri ve yeni yazılar doğrudan e-postanıza gelsin',
    'newsletter.email_placeholder': 'E-posta adresiniz',
    'newsletter.subscribe': 'Abone Ol',
    
    // FAQ
    'faq.title': 'Sık Sorulan Sorular',
    'faq.subtitle': 'Diş tedavisi, implant, estetik ve sağlık hakkında sık sorulan sorulara yanıtlar',
    'faq.category_all': 'Tümü',
    'faq.category_implant': 'İmplant',
    'faq.category_aesthetic': 'Estetik',
    'faq.category_health': 'Sağlık',
    'faq.q1': 'İmplant ne kadar sürer?',
    'faq.a1': 'İmplant tedavisi genellikle 3-6 ay sürer. İlk aşamada implant kemik içine yerleştirilir, daha sonra 3-6 ay beklenerek osseointegrasyon sağlanır. Son aşamada kron yerleştirilir.',
    'faq.q2': 'İmplant tedavisi açı yapar mı?',
    'faq.a2': 'İmplant yerleştirilmesi sırasında lokal anestezi kullanıldığı için açı hissedilmez. Tedavi sonrası hafif rahatsızlık olabilir, ancak bu normal ve kontrol edilebilir.',
    'faq.q3': 'Veneer ne kadar dayanır?',
    'faq.a3': 'Laminat veneer 10-15 yıl dayanabilir. Uygun bakım ve hijyen ile daha uzun süre dayanması mümkündür.',
    'faq.q4': 'Gülüş tasarımı ne kadar sürer?',
    'faq.a4': 'Gülüş tasarımı 1-2 seansı içinde tamamlanabilir. Kompleks durumlarda daha fazla seans gerekebilir.',
    'faq.q5': 'Diş temizliği ne kadar sürede bir yapılmalıdır?',
    'faq.a5': 'İdeal olarak her 6 ayında bir profesyonel diş temizliği yapılmalıdır. Diş taşı fazla olan kişiler 3-4 ayda bir kontrol edilmelidir.',
    'faq.q6': 'Diş çürüğü nasıl önlenir?',
    'faq.a6': 'Diş çürüğünü önlemek için günde iki kez diş fırçalama, diş ipleri kullanma, Şker tüketimini azaltma ve düzenli diş kontrolü önemlidir.',
    'faq.contact_title': 'Daha Fazla Soru mu Var?',
    'faq.contact_subtitle': 'Sorularınızı bize WhatsApp veya telefon üzerinden sorabilirsiniz',
    'faq.contact_button': 'Bize Ulaşın',
  },
  en: {
    // Header & Navigation
    'header.services': 'Services',
    'header.testimonials': 'Patient Reviews',
    'header.contact': 'Contact',
    'header.appointment': 'Book Appointment',

    // Hero Section
    'hero.title1': 'Your Smile,',
    'hero.title2': 'Our Design',
    'hero.description': 'Premium dental treatment at international standards. Doctor-owned boutique clinic. Patients from UK, USA and Europe trust us with confidence.',
    'hero.cta1': 'Get Free Quote',
    'hero.cta2': 'About Us',

    // Stats
    'stats.patients': 'Happy Patients',
    'stats.experience': 'Years Experience',
    'stats.doctors': 'Expert Doctors',
    'stats.services': 'Service Areas',

    // Services Section
    'services.title': 'Our Services',
    'services.subtitle': 'Comprehensive and modern treatment options for every aspect of your dental health',
    'services.smile': 'Smile Design',
    'services.smile_desc': 'Personalized smile design combining aesthetics and functionality.',
    'services.implant': 'Implant Treatment',
    'services.implant_desc': 'World-class implant technology with expert dental team.',
    'services.laminate': 'Laminate Veneer',
    'services.laminate_desc': 'Natural-looking, durable laminate veneer applications.',
    'services.ortho': 'Orthodontic Treatment',
    'services.ortho_desc': 'Fast and effective teeth alignment with modern techniques.',
    'services.zircon': 'Zirconia Crown',
    'services.zircon_desc': 'Biocompatible and aesthetic zirconia crown applications.',
    'services.cleaning': 'Teeth Cleaning',
    'services.cleaning_desc': 'Professional teeth cleaning and oral health consultation.',

    // Testimonials Section
    'testimonials.title': 'Patient Reviews',
    'testimonials.subtitle': 'Real feedback from our international patients',
    'testimonials.sarah': 'The service at Klinik AURA was amazing. Dr. Çağdaş is very professional and friendly. The results exceeded my expectations.',
    'testimonials.marcus': 'International standard service. The team was very attentive and I felt supported throughout the treatment process.',
    'testimonials.emma': 'The best clinic in Zeytinburnu. Technology and human touch are perfectly combined.',
    'testimonials.david': 'Very satisfied. Dr. Eda\'s approach is very professional and patient-focused. I recommend it.',
    'testimonials.sarah_title': 'Implant Treatment',
    'testimonials.marcus_title': 'Smile Design',
    'testimonials.emma_title': 'Zirconia Crown',
    'testimonials.david_title': 'Orthodontic Treatment',
    'testimonials.sarah_country': 'United Kingdom',
    'testimonials.marcus_country': 'Germany',
    'testimonials.emma_country': 'Spain',
    'testimonials.david_country': 'USA',

    // Results Section
    'results.title': 'Treatment Results',
    'results.subtitle': 'Real patient examples - Shared in compliance with privacy and ethical guidelines',
    'results.example': 'Treatment Example',

    // Contact Section
    'contact.title': 'Get Free Quote',
    'contact.subtitle': 'Fill out the form to get detailed information about your treatment plan',
    'contact.name': 'Full Name',
    'contact.name_placeholder': 'Your Name',
    'contact.email': 'Email',
    'contact.email_placeholder': 'email@example.com',
    'contact.phone': 'Phone',
    'contact.phone_placeholder': '+90 5XX XXX XXXX',
    'contact.service': 'Service',
    'contact.service_placeholder': 'Select',
    'contact.message': 'Message',
    'contact.message_placeholder': 'Your questions about treatment...',
    'contact.submit': 'Get Quote',
    'contact.success_title': 'Successfully Sent!',
    'contact.success_msg': 'We will contact you shortly.',

    // Footer
    'footer.description': 'Premium dental treatment at international standards.',
    'footer.contact_title': 'Contact',
    'footer.location': 'Zeytinburnu, Istanbul',
    'footer.phone': '+90 (212) XXX XXXX',
    'footer.email': 'info@clinicaura.com',
    'footer.hours_title': 'Hours',
    'footer.hours_weekday': 'Monday - Friday: 09:00 - 18:00',
    'footer.hours_saturday': 'Saturday: 10:00 - 16:00',
    'footer.hours_sunday': 'Sunday: Closed',
    'footer.copyright': '© 2026 Klinik AURA. All rights reserved.',
    
    // WhatsApp Messages
    'whatsapp.greeting': 'Hello! I would like to book an appointment at Klinik AURA.',
    
    // Blog
    'blog.title': 'Dental Health Blog',
    'blog.subtitle': 'Expert tips, treatment guides, and frequently asked questions about dental health',
    'blog.search_placeholder': 'Search blog posts...',
    'blog.category_all': 'All',
    'blog.category_implant': 'Implants',
    'blog.category_aesthetic': 'Aesthetic',
    'blog.category_health': 'Health',
    'blog.category_orthodontic': 'Orthodontic',
    'blog.read_more': 'Read More',
    'blog.no_posts': 'No posts found',
    'blog.post1_title': 'Dental Implants: Complete Guide',
    'blog.post1_excerpt': 'Everything you need to know about dental implants, how they are placed, and the recovery process.',
    'blog.post1_content': 'A dental implant is an artificial tooth root that replaces a missing tooth...',
    'blog.post2_title': 'Smile Design: Boost Your Confidence',
    'blog.post2_excerpt': 'Modern smile design techniques and the possibilities offered by aesthetic dentistry.',
    'blog.post2_content': 'A beautiful smile has not only aesthetic value but also psychological impact...',
    'blog.post3_title': '7 Golden Rules to Protect Your Teeth',
    'blog.post3_excerpt': 'Practical tips and recommendations from expert doctors to maintain dental health.',
    'blog.post3_content': 'Dental health is an important part of overall health...',
    
    // Newsletter
    'newsletter.title': 'Get Dental Health Tips',
    'newsletter.subtitle': 'Receive expert tips and new articles about dental health directly to your inbox every week',
    'newsletter.email_placeholder': 'Your email address',
    'newsletter.subscribe': 'Subscribe',
    
    // FAQ
    'faq.title': 'Frequently Asked Questions',
    'faq.subtitle': 'Answers to frequently asked questions about dental treatment, implants, aesthetics and health',
    'faq.category_all': 'All',
    'faq.category_implant': 'Implants',
    'faq.category_aesthetic': 'Aesthetic',
    'faq.category_health': 'Health',
    'faq.q1': 'How long does implant treatment take?',
    'faq.a1': 'Implant treatment usually takes 3-6 months. In the first phase, the implant is placed in the bone, then osseointegration is achieved after waiting 3-6 months. In the final phase, the crown is placed.',
    'faq.q2': 'Does implant placement hurt?',
    'faq.a2': 'Local anesthesia is used during implant placement, so no pain is felt. There may be mild discomfort after treatment, but this is normal and manageable.',
    'faq.q3': 'How long do veneers last?',
    'faq.a3': 'Laminate veneers can last 10-15 years. With proper care and hygiene, they can last even longer.',
    'faq.q4': 'How long does smile design take?',
    'faq.a4': 'Smile design can be completed in 1-2 sessions. Complex cases may require more sessions.',
    'faq.q5': 'How often should teeth cleaning be done?',
    'faq.a5': 'Ideally, professional teeth cleaning should be done every 6 months. People with excessive tartar should be checked every 3-4 months.',
    'faq.q6': 'How to prevent tooth decay?',
    'faq.a6': 'To prevent tooth decay, brush your teeth twice a day, use dental floss, reduce sugar consumption, and have regular dental checkups.',
    'faq.contact_title': 'Have More Questions?',
    'faq.contact_subtitle': 'You can ask your questions via WhatsApp or phone',
    'faq.contact_button': 'Contact Us',
  },
  de: {
    // Header & Navigation
    'header.services': 'Dienstleistungen',
    'header.testimonials': 'Patientenbewertungen',
    'header.contact': 'Kontakt',
    'header.appointment': 'Termin buchen',

    // Hero Section
    'hero.title1': 'Ihr Lächeln,',
    'hero.title2': 'Unser Design',
    'hero.description': 'Premium-Zahnbehandlung nach internationalen Standards. Zahnarztgeführete Boutique-Klinik. Patienten aus Großbritannien, USA und Europa vertrauen uns.',
    'hero.cta1': 'Kostenloses Angebot',
    'hero.cta2': 'Über uns',

    // Stats
    'stats.patients': 'Zufriedene Patienten',
    'stats.experience': 'Jahre Erfahrung',
    'stats.doctors': 'Experten-Zahnärzte',
    'stats.services': 'Servicebereiche',

    // Services Section
    'services.title': 'Unsere Dienstleistungen',
    'services.subtitle': 'Umfassende und moderne Behandlungsmöglichkeiten für jeden Aspekt Ihrer Zahngesundheit',
    'services.smile': 'Lächeln-Design',
    'services.smile_desc': 'Personalisiertes Lächeln-Design, das Ästhetik und Funktionalität vereint.',
    'services.implant': 'Implantatbehandlung',
    'services.implant_desc': 'Weltklasse-Implantattechnologie mit Expertenteam.',
    'services.laminate': 'Laminate Veneer',
    'services.laminate_desc': 'Natürlich aussehende, langlebige Laminate-Veneer-Anwendungen.',
    'services.ortho': 'Kieferorthopädische Behandlung',
    'services.ortho_desc': 'Schnelle und effektive Zahnausrichtung mit modernen Techniken.',
    'services.zircon': 'Zirkondioxid-Krone',
    'services.zircon_desc': 'Biokompatible und ästhetische Zirkondioxid-Kronen-Anwendungen.',
    'services.cleaning': 'Zahnreinigung',
    'services.cleaning_desc': 'Professionelle Zahnreinigung und Mundgesundheitsberatung.',

    // Testimonials Section
    'testimonials.title': 'Patientenbewertungen',
    'testimonials.subtitle': 'Echte Bewertungen von unseren internationalen Patienten',
    'testimonials.sarah': 'Der Service in der Klinik AURA war fantastisch. Dr. Çağdaş ist sehr professionell und freundlich. Das Ergebnis übertraf meine Erwartungen.',
    'testimonials.marcus': 'Service nach internationalem Standard. Das Team war sehr aufmerksam und ich fühlte mich während des gesamten Behandlungsprozesses unterstützt.',
    'testimonials.emma': 'Die beste Klinik in Zeytinburnu. Technologie und menschliche Komponente sind perfekt kombiniert.',
    'testimonials.david': 'Sehr zufrieden. Dr. Edas Ansatz ist sehr professionell und patientenorientiert. Ich empfehle es.',
    'testimonials.sarah_title': 'Implantatbehandlung',
    'testimonials.marcus_title': 'Lächeln-Design',
    'testimonials.emma_title': 'Zirkondioxid-Krone',
    'testimonials.david_title': 'Kieferorthopädische Behandlung',
    'testimonials.sarah_country': 'Vereinigtes Königreich',
    'testimonials.marcus_country': 'Deutschland',
    'testimonials.emma_country': 'Spanien',
    'testimonials.david_country': 'USA',

    // Results Section
    'results.title': 'Behandlungsergebnisse',
    'results.subtitle': 'Echte Patientenbeispiele - Geteilt in Übereinstimmung mit Datenschutz- und ethischen Richtlinien',
    'results.example': 'Behandlungsbeispiel',

    // Contact Section
    'contact.title': 'Kostenloses Angebot',
    'contact.subtitle': 'Füllen Sie das Formular aus, um detaillierte Informationen zu Ihrem Behandlungsplan zu erhalten',
    'contact.name': 'Vollständiger Name',
    'contact.name_placeholder': 'Ihr Name',
    'contact.email': 'E-Mail',
    'contact.email_placeholder': 'email@example.com',
    'contact.phone': 'Telefon',
    'contact.phone_placeholder': '+90 5XX XXX XXXX',
    'contact.service': 'Dienstleistung',
    'contact.service_placeholder': 'Auswählen',
    'contact.message': 'Nachricht',
    'contact.message_placeholder': 'Ihre Fragen zur Behandlung...',
    'contact.submit': 'Angebot erhalten',
    'contact.success_title': 'Erfolgreich versendet!',
    'contact.success_msg': 'Wir werden Sie in Kürze kontaktieren.',

    // Footer
    'footer.description': 'Premium-Zahnbehandlung nach internationalen Standards.',
    'footer.contact_title': 'Kontakt',
    'footer.location': 'Zeytinburnu, Istanbul',
    'footer.phone': '+90 (212) XXX XXXX',
    'footer.email': 'info@clinicaura.com',
    'footer.hours_title': 'Öffnungszeiten',
    'footer.hours_weekday': 'Montag - Freitag: 09:00 - 18:00',
    'footer.hours_saturday': 'Samstag: 10:00 - 16:00',
    'footer.hours_sunday': 'Sonntag: Geschlossen',
    'footer.copyright': '© 2026 Klinik AURA. Alle Rechte vorbehalten.',
    
    // WhatsApp Messages
    'whatsapp.greeting': 'Hallo! Ich möchte einen Termin in der Klinik AURA vereinbaren.',
    
    // Blog
    'blog.title': 'Zahngesundheits-Blog',
    'blog.subtitle': 'Expertentipps, Behandlungsleitfäden und häufig gestellte Fragen zur Zahngesundheit',
    'blog.search_placeholder': 'Blogbeiträge durchsuchen...',
    'blog.category_all': 'Alle',
    'blog.category_implant': 'Implantate',
    'blog.category_aesthetic': 'Ästhetik',
    'blog.category_health': 'Gesundheit',
    'blog.category_orthodontic': 'Kieferorthopädie',
    'blog.read_more': 'Mehr lesen',
    'blog.no_posts': 'Keine Beiträge gefunden',
    'blog.post1_title': 'Zahnimplantate: Vollständiger Leitfaden',
    'blog.post1_excerpt': 'Alles, was Sie über Zahnimplantate, deren Einsatz und den Genesungsprozess wissen müssen.',
    'blog.post1_content': 'Ein Zahnimplantat ist eine künstliche Zahnwurzel, die einen fehlenden Zahn ersetzt...',
    'blog.post2_title': 'Smile Design: Steigern Sie Ihr Selbstvertrauen',
    'blog.post2_excerpt': 'Moderne Smile-Design-Techniken und die Möglichkeiten der ästhetischen Zahnmedizin.',
    'blog.post2_content': 'Ein schönes Lächeln hat nicht nur ästhetischen Wert, sondern auch psychologische Auswirkungen...',
    'blog.post3_title': '7 Goldene Regeln zum Schutz Ihrer Zähne',
    'blog.post3_excerpt': 'Praktische Tipps und Empfehlungen von Experten zur Erhaltung der Zahngesundheit.',
    'blog.post3_content': 'Zahngesundheit ist ein wichtiger Teil der Gesamtgesundheit...',
    
    // Newsletter
    'newsletter.title': 'Zahngesundheitstipps erhalten',
    'newsletter.subtitle': 'Erhalten Sie jede Woche Expertentipps und neue Artikel zur Zahngesundheit direkt in Ihren Posteingang',
    'newsletter.email_placeholder': 'Ihre E-Mail-Adresse',
    'newsletter.subscribe': 'Abonnieren',
    
    // FAQ
    'faq.title': 'Häufig gestellte Fragen',
    'faq.subtitle': 'Antworten auf häufig gestellte Fragen zu Zahnbehandlung, Implantaten, Ästhetik und Gesundheit',
    'faq.category_all': 'Alle',
    'faq.category_implant': 'Implantate',
    'faq.category_aesthetic': 'Ästhetik',
    'faq.category_health': 'Gesundheit',
    'faq.q1': 'Wie lange dauert eine Implantatbehandlung?',
    'faq.a1': 'Die Implantatbehandlung dauert in der Regel 3-6 Monate. In der ersten Phase wird das Implantat in den Knochen eingeführt, dann wird nach 3-6 Monaten Osseointegration erreicht. In der letzten Phase wird die Krone platziert.',
    'faq.q2': 'Tut das Einsetzen eines Implantats weh?',
    'faq.a2': 'Bei der Implantatplatzierung wird eine lokale Anästhesie verwendet, daher wird kein Schmerz verspürt. Nach der Behandlung kann es zu leichten Beschwerden kommen, dies ist jedoch normal und handhabbar.',
    'faq.q3': 'Wie lange halten Veneers?',
    'faq.a3': 'Laminat-Veneers können 10-15 Jahre halten. Mit angemessener Pflege und Hygiene können sie noch länger halten.',
    'faq.q4': 'Wie lange dauert ein Smile Design?',
    'faq.a4': 'Das Smile Design kann in 1-2 Sitzungen abgeschlossen werden. Komplexe Fälle können mehr Sitzungen erfordern.',
    'faq.q5': 'Wie oft sollte eine Zahnreinigung durchgeführt werden?',
    'faq.a5': 'Idealerweise sollte eine professionelle Zahnreinigung alle 6 Monate durchgeführt werden. Menschen mit übermäßigem Zahnstein sollten alle 3-4 Monate kontrolliert werden.',
    'faq.q6': 'Wie kann man Karies verhindern?',
    'faq.a6': 'Um Karies zu verhindern, putzen Sie Ihre Zähne zweimal täglich, verwenden Sie Zahnseide, reduzieren Sie den Zuckerkonsum und lassen Sie sich regelmäßig zahnmedizinisch untersuchen.',
    'faq.contact_title': 'Haben Sie noch Fragen?',
    'faq.contact_subtitle': 'Sie können Ihre Fragen über WhatsApp oder Telefon stellen',
    'faq.contact_button': 'Kontaktieren Sie uns',
  },
  ru: {
    // Header & Navigation
    'header.services': 'Услуги',
    'header.testimonials': 'Отзывы пациентов',
    'header.contact': 'Контакт',
    'header.appointment': 'Записаться на прием',

    // Hero Section
    'hero.title1': 'Ваша улыбка,',
    'hero.title2': 'Наш дизайн',
    'hero.description': 'Премиум стоматологическое лечение по международным стандартам. Клиника, принадлежащая врачу. Пациенты из Великобритании, США и Европы доверяют нам.',
    'hero.cta1': 'Получить бесплатную смету',
    'hero.cta2': 'О нас',

    // Stats
    'stats.patients': 'Довольных пациентов',
    'stats.experience': 'Лет опыта',
    'stats.doctors': 'Врачей-специалистов',
    'stats.services': 'Областей услуг',

    // Services Section
    'services.title': 'Наши услуги',
    'services.subtitle': 'Комплексные и современные варианты лечения для каждого аспекта вашего здоровья зубов',
    'services.smile': 'Дизайн улыбки',
    'services.smile_desc': 'Персонализированный дизайн улыбки, сочетающий эстетику и функциональность.',
    'services.implant': 'Имплантация',
    'services.implant_desc': 'Имплантаты мирового класса с командой экспертов.',
    'services.laminate': 'Ламинированные виниры',
    'services.laminate_desc': 'Естественно выглядящие, долговечные ламинированные виниры.',
    'services.ortho': 'Ортодонтическое лечение',
    'services.ortho_desc': 'Быстрое и эффективное выравнивание зубов современными методами.',
    'services.zircon': 'Циркониевая коронка',
    'services.zircon_desc': 'Биосовместимые и эстетичные циркониевые коронки.',
    'services.cleaning': 'Чистка зубов',
    'services.cleaning_desc': 'Профессиональная чистка зубов и консультация по гигиене полости рта.',

    // Testimonials Section
    'testimonials.title': 'Отзывы пациентов',
    'testimonials.subtitle': 'Реальные отзывы от наших международных пациентов',
    'testimonials.sarah': 'Услуга в клинике AURA была потрясающей. Доктор Чагдаш очень профессионален и дружелюбен. Результат превзошел мои ожидания.',
    'testimonials.marcus': 'Услуга по международным стандартам. Команда была очень внимательна, и я чувствовал поддержку на протяжении всего процесса лечения.',
    'testimonials.emma': 'Лучшая клиника в Зейтинбурну. Технология и человеческий подход идеально сочетаются.',
    'testimonials.david': 'Очень доволен. Подход доктора Еды очень профессионален и ориентирован на пациента. Рекомендую.',
    'testimonials.sarah_title': 'Имплантация',
    'testimonials.marcus_title': 'Дизайн улыбки',
    'testimonials.emma_title': 'Циркониевая коронка',
    'testimonials.david_title': 'Ортодонтическое лечение',
    'testimonials.sarah_country': 'Великобритания',
    'testimonials.marcus_country': 'Германия',
    'testimonials.emma_country': 'Испания',
    'testimonials.david_country': 'США',

    // Results Section
    'results.title': 'Результаты лечения',
    'results.subtitle': 'Реальные примеры пациентов - поделены в соответствии с правилами конфиденциальности и этики',
    'results.example': 'Пример лечения',

    // Contact Section
    'contact.title': 'Получить бесплатную смету',
    'contact.subtitle': 'Заполните форму, чтобы получить подробную информацию о вашем плане лечения',
    'contact.name': 'Полное имя',
    'contact.name_placeholder': 'Ваше имя',
    'contact.email': 'Электронная почта',
    'contact.email_placeholder': 'email@example.com',
    'contact.phone': 'Телефон',
    'contact.phone_placeholder': '+90 5XX XXX XXXX',
    'contact.service': 'Услуга',
    'contact.service_placeholder': 'Выбрать',
    'contact.message': 'Сообщение',
    'contact.message_placeholder': 'Ваши вопросы о лечении...',
    'contact.submit': 'Получить смету',
    'contact.success_title': 'Успешно отправлено!',
    'contact.success_msg': 'Мы свяжемся с вами в ближайшее время.',

    // Footer
    'footer.description': 'Премиум стоматологическое лечение по международным стандартам.',
    'footer.contact_title': 'Контакт',
    'footer.location': 'Зейтинбурну, Стамбул',
    'footer.phone': '+90 (212) XXX XXXX',
    'footer.email': 'info@clinicaura.com',
    'footer.hours_title': 'Часы работы',
    'footer.hours_weekday': 'Пн - Пт: 09:00 - 18:00',
    'footer.hours_saturday': 'Сб: 10:00 - 16:00',
    'footer.hours_sunday': 'Вс: Закрыто',
    'footer.copyright': '© 2026 Klinik AURA. Все права защищены.',
    
    // WhatsApp Messages
    'whatsapp.greeting': 'Привет! Я хотел бы записаться на прием в клинику AURA.',
    
    // Blog
    'blog.title': 'Блог здоровья зубов',
    'blog.subtitle': 'Советы экспертов, руководства по лечению и часто задаваемые вопросы о здоровье зубов',
    'blog.search_placeholder': 'Поиск в блоге...',
    'blog.category_all': 'Все',
    'blog.category_implant': 'Имплантаты',
    'blog.category_aesthetic': 'Эстетика',
    'blog.category_health': 'Здоровье',
    'blog.category_orthodontic': 'Ортодонтия',
    'blog.read_more': 'Читать далее',
    'blog.no_posts': 'Посты не найдены',
    'blog.post1_title': 'Зубные имплантаты: полное руководство',
    'blog.post1_excerpt': 'Все, что вам нужно знать о зубных имплантатах, их установке и процессе восстановления.',
    'blog.post1_content': 'Зубной имплантат - это искусственный корень зуба, который заменяет отсутствующий зуб...',
    'blog.post2_title': 'Дизайн улыбки: повысьте уверенность в себе',
    'blog.post2_excerpt': 'Современные методы дизайна улыбки и возможности эстетической стоматологии.',
    'blog.post2_content': 'Красивая улыбка имеет не только эстетическую ценность, но и психологическое воздействие...',
    'blog.post3_title': '7 золотых правил защиты зубов',
    'blog.post3_excerpt': 'Практические советы и рекомендации экспертов по сохранению здоровья зубов.',
    'blog.post3_content': 'Здоровье зубов - важная часть общего здоровья...',
    
    // Newsletter
    'newsletter.title': 'Получите советы по здоровью зубов',
    'newsletter.subtitle': 'Получайте советы экспертов и новые статьи о здоровье зубов прямо на вашу почту каждую неделю',
    'newsletter.email_placeholder': 'Ваш адрес электронной почты',
    'newsletter.subscribe': 'Подписаться',
    
    // FAQ
    'faq.title': 'Часто задаваемые вопросы',
    'faq.subtitle': 'Ответы на часто задаваемые вопросы о стоматологическом лечении, имплантатах, эстетике и здоровье',
    'faq.category_all': 'Все',
    'faq.category_implant': 'Имплантаты',
    'faq.category_aesthetic': 'Эстетика',
    'faq.category_health': 'Здоровье',
    'faq.q1': 'Сколько времени занимает лечение имплантатом?',
    'faq.a1': 'Лечение имплантатом обычно занимает 3-6 месяцев. На первом этапе имплантат устанавливается в кость, затем после ожидания 3-6 месяцев достигается оссеоинтеграция. На завершающем этапе устанавливается коронка.',
    'faq.q2': 'Болит ли установка имплантата?',
    'faq.a2': 'При установке имплантата используется локальная анестезия, поэтому боли не испытывается. После лечения может быть небольшое дискомфорт, но это нормально и управляемо.',
    'faq.q3': 'На какое время рассчитаны виниры?',
    'faq.a3': 'Ламинатные виниры могут служить 10-15 лет. При правильном уходе и гигиене они могут служить еще дольше.',
    'faq.q4': 'На какое время рассчитан дизайн улыбки?',
    'faq.a4': 'Дизайн улыбки может быть выполнен за 1-2 сеанса. В сложных случаях может потребоваться больше сеансов.',
    'faq.q5': 'Как часто следует чистить зубы?',
    'faq.a5': 'Профессиональная чистка зубов должна проводиться каждые 6 месяцев. Люди с большим количеством зубного камня должны проверяться каждые 3-4 месяца.',
    'faq.q6': 'Как предотвратить кариес?',
    'faq.a6': 'Чтобы предотвратить кариес, чистите зубы два раза в день, используйте зубную нить, снижайте потребление сахара и регулярно посещайте стоматолога.',
    'faq.contact_title': 'Есть еще вопросы?',
    'faq.contact_subtitle': 'Вы можете задать свои вопросы через WhatsApp или телефон',
    'faq.contact_button': 'Свяжитесь с нами',
  },
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('language') as Language;
      return saved || 'tr';
    }
    return 'tr';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return (translations[language] as Record<string, string>)[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
