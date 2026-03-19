import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      nav: {
        services: "Services",
        industries: "Industries",
        whyUs: "Why Us",
        projects: "Projects",
        faq: "FAQ",
        quote: "Request a Quote"
      },
      hero: {
        badge: "14+ Years of Expertise",
        title1: "Premium Cold",
        title2: "Storage Solutions",
        subtitle: "Cold storage moves smarter with REFRID technology.",
        desc: "Custom cold rooms, high-performance refrigeration, and nationwide maintenance. The complete A → Z solution for Algeria's industrial cooling needs.",
        getStarted: "Get Started",
        expertise: "+ 14 Years of Expertise"
      },
      services: {
        title: "Transforming Industrial Cooling",
        subtitle: "with Smart Engineering.",
        desc: "From custom design to nationwide maintenance, we provide the most reliable refrigeration systems in Algeria.",
        coldRooms: {
          title: "Custom Cold Rooms",
          desc: "Positive (+10°C) and Negative (-20°C) solutions tailored to your specific temperature and volume requirements."
        },
        installation: {
          title: "Expert Installation",
          desc: "Professional setup by certified technicians ensuring optimized performance and energy efficiency."
        },
        stats: {
          badge: "Reliability Score",
          title: "14+",
          subtitle: "Years of Excellence",
          desc: "Trusted by hundreds of businesses across all 58 wilayas of Algeria."
        }
      },
      process: {
        title: "Your Cooling Journey, Simplified.",
        desc: "We handle the complexity of industrial refrigeration so you can focus on growing your business.",
        steps: [
          {
            title: "Design & Study",
            desc: "We analyze your needs to create a custom blueprint optimized for your specific industry."
          },
          {
            title: "Precision Installation",
            desc: "Our team handles the full setup, from panels to advanced cooling units, with zero downtime."
          },
          {
            title: "Lifetime Support",
            desc: "Continuous monitoring and maintenance to ensure your systems never fail."
          }
        ]
      },
      features: {
        title: "Powering Your Industrial Future",
        desc: "Explore the key features designed to simplify, secure, and supercharge your business.",
        items: [
          { title: "Secure Access", desc: "Advanced monitoring systems with real-time temperature alerts." },
          { title: "Instant Cooling", desc: "High-performance compressors for rapid temperature control." },
          { title: "Smart Insights", desc: "Energy consumption reports to help you optimize costs." },
          { title: "Nationwide Logistics", desc: "Service and parts delivery across all 58 Algerian wilayas." },
          { title: "Custom Equipment", desc: "Supply of premium compressors, fans, and electrical panels." },
          { title: "24/7 Support", desc: "Dedicated technical team ready for emergency maintenance." }
        ]
      },
      cta: {
        title: "Ready to Optimize Your",
        highlight: "Cold Storage?",
        desc: "Join hundreds of Algerian businesses that trust REFRID for their critical refrigeration needs.",
        quote: "Request a Quote",
        support: "Contact Support"
      },
      faq: {
        title: "Have Questions?",
        desc: "Find quick solutions to common queries about our refrigeration solutions.",
        items: [
          { q: "What types of cold rooms do you design?", a: "We specialize in both positive (0°C to +10°C) and negative (-10°C to -20°C) cold rooms, as well as large-scale industrial warehouses and freezing tunnels." },
          { q: "Do you provide service outside of Algiers?", a: "Yes, REFRID operates nationwide across all 58 wilayas of Algeria, providing installation and maintenance services wherever you are." },
          { q: "What industries do you serve?", a: "We serve a wide range of sectors including the food industry, agriculture, healthcare (hospitals/pharmacies), hotels, and large-scale retail." },
          { q: "How long does a typical installation take?", a: "Duration depends on the project size, but a standard custom cold room installation typically takes between 5 to 14 business days from design approval." },
          { q: "Do you offer maintenance for existing systems?", a: "Absolutely. We provide comprehensive maintenance packages and emergency repair services for both our own installations and existing refrigeration systems." }
        ]
      },
      footer: {
        desc: "Leading Algerian company specializing in the design, installation, and maintenance of custom cold storage solutions. 14+ years of industrial excellence.",
        company: "Company",
        links: ["About Us", "Services", "Projects", "Contact"],
        contact: "Contact",
        address: "Algiers, Algeria",
        rights: "© 2026 REFRID Algeria. All rights reserved.",
        crafted: "Crafted for Excellence"
      },
      industries: {
        agriculture: "Agriculture",
        foodIndustry: "Food Industry",
        hospitals: "Hospitals",
        hotels: "Hotels",
        retail: "Retail",
        pharma: "Pharma"
      },
      stats: {
        wilayas: "Wilayas",
        reliability: "Reliability"
      }
    }
  },
  fr: {
    translation: {
      nav: {
        services: "Services",
        industries: "Industries",
        whyUs: "Pourquoi Nous",
        projects: "Projets",
        faq: "FAQ",
        quote: "Demander un Devis"
      },
      hero: {
        badge: "14+ Ans d'Expertise",
        title1: "Solutions de Stockage",
        title2: "Frigorifique Premium",
        subtitle: "Le stockage à froid devient plus intelligent avec la technologie REFRID.",
        desc: "Chambres froides sur mesure, réfrigération haute performance et maintenance nationale. La solution complète de A à Z pour les besoins de refroidissement industriel en Algérie.",
        getStarted: "Commencer",
        expertise: "+ 14 Ans d'Expertise"
      },
      services: {
        title: "Transformer le Refroidissement Industriel",
        subtitle: "avec une Ingénierie Intelligente.",
        desc: "De la conception sur mesure à la maintenance nationale, nous fournissons les systèmes de réfrigération les plus fiables en Algérie.",
        coldRooms: {
          title: "Chambres Froides sur Mesure",
          desc: "Solutions positives (+10°C) et négatives (-20°C) adaptées à vos besoins spécifiques de température et de volume."
        },
        installation: {
          title: "Installation Experte",
          desc: "Installation professionnelle par des techniciens certifiés assurant une performance optimisée et une efficacité énergétique."
        },
        stats: {
          badge: "Score de Fiabilité",
          title: "14+",
          subtitle: "Années d'Excellence",
          desc: "Approuvé par des centaines d'entreprises dans les 58 wilayas d'Algérie."
        }
      },
      process: {
        title: "Votre Parcours de Refroidissement, Simplifié.",
        desc: "Nous gérons la complexité de la réfrigération industrielle pour que vous puissiez vous concentrer sur la croissance de votre entreprise.",
        steps: [
          {
            title: "Conception & Étude",
            desc: "Nous analysons vos besoins pour créer un plan personnalisé optimisé pour votre industrie spécifique."
          },
          {
            title: "Installation de Précision",
            desc: "Notre équipe s'occupe de l'installation complète, des panneaux aux unités de refroidissement avancées, sans interruption."
          },
          {
            title: "Support à Vie",
            desc: "Surveillance et maintenance continues pour garantir que vos systèmes ne tombent jamais en panne."
          }
        ]
      },
      features: {
        title: "Propulser Votre Avenir Industriel",
        desc: "Explorez les fonctionnalités clés conçues pour simplifier, sécuriser et dynamiser votre entreprise.",
        items: [
          { title: "Accès Sécurisé", desc: "Systèmes de surveillance avancés avec alertes de température en temps réel." },
          { title: "Refroidissement Instantané", desc: "Compresseurs haute performance pour un contrôle rapide de la température." },
          { title: "Analyses Intelligentes", desc: "Rapports de consommation d'énergie pour vous aider à optimiser les coûts." },
          { title: "Logistique Nationale", desc: "Livraison de services et de pièces dans les 58 wilayas algériennes." },
          { title: "Équipement Personnalisé", desc: "Fourniture de compresseurs, ventilateurs et panneaux électriques premium." },
          { title: "Support 24/7", desc: "Équipe technique dédiée prête pour une maintenance d'urgence." }
        ]
      },
      cta: {
        title: "Prêt à Optimiser Votre",
        highlight: "Stockage à Froid ?",
        desc: "Rejoignez des centaines d'entreprises algériennes qui font confiance à REFRID pour leurs besoins critiques en réfrigération.",
        quote: "Demander un Devis",
        support: "Contacter le Support"
      },
      faq: {
        title: "Des Questions ?",
        desc: "Trouvez des solutions rapides aux questions courantes sur nos solutions de réfrigération.",
        items: [
          { q: "Quels types de chambres froides concevez-vous ?", a: "Nous nous spécialisons dans les chambres froides positives (0°C à +10°C) et négatives (-10°C à -20°C), ainsi que dans les entrepôts industriels à grande échelle et les tunnels de congélation." },
          { q: "Fournissez-vous des services en dehors d'Alger ?", a: "Oui, REFRID opère dans tout le pays, dans les 58 wilayas d'Algérie, fournissant des services d'installation et de maintenance où que vous soyez." },
          { q: "Quelles industries servez-vous ?", a: "Nous servons un large éventail de secteurs, notamment l'industrie alimentaire, l'agriculture, la santé (hôpitaux/pharmacies), les hôtels et la grande distribution." },
          { q: "Combien de temps prend une installation typique ?", a: "La durée dépend de la taille du projet, mais une installation de chambre froide personnalisée standard prend généralement entre 5 et 14 jours ouvrables après approbation de la conception." },
          { q: "Proposez-vous la maintenance des systèmes existants ?", a: "Absolument. Nous proposons des forfaits de maintenance complets et des services de réparation d'urgence pour nos propres installations et les systèmes de réfrigération existants." }
        ]
      },
      footer: {
        desc: "Entreprise algérienne leader spécialisée dans la conception, l'installation et la maintenance de solutions de stockage à froid sur mesure. Plus de 14 ans d'excellence industrielle.",
        company: "Entreprise",
        links: ["À Propos", "Services", "Projets", "Contact"],
        contact: "Contact",
        address: "Alger, Algérie",
        rights: "© 2026 REFRID Algérie. Tous droits réservés.",
        crafted: "Conçu pour l'Excellence"
      },
      industries: {
        agriculture: "Agriculture",
        foodIndustry: "Industrie Alimentaire",
        hospitals: "Hôpitaux",
        hotels: "Hôtels",
        retail: "Commerce de Détail",
        pharma: "Pharmacie"
      },
      stats: {
        wilayas: "Wilayas",
        reliability: "Fiabilité"
      }
    }
  },
  ar: {
    translation: {
      nav: {
        services: "الخدمات",
        industries: "الصناعات",
        whyUs: "لماذا نحن",
        projects: "المشاريع",
        faq: "الأسئلة الشائعة",
        quote: "طلب عرض سعر"
      },
      hero: {
        badge: "أكثر من 14 عاماً من الخبرة",
        title1: "حلول تخزين",
        title2: "تبريد متميزة",
        subtitle: "التخزين البارد يتحرك بذكاء مع تقنية REFRID.",
        desc: "غرف تبريد مخصصة، تبريد عالي الأداء، وصيانة على مستوى الوطن. الحل الكامل من الألف إلى الياء لاحتياجات التبريد الصناعي في الجزائر.",
        getStarted: "ابدأ الآن",
        expertise: "+ 14 عاماً من الخبرة"
      },
      services: {
        title: "تحويل التبريد الصناعي",
        subtitle: "بواسطة الهندسة الذكية.",
        desc: "من التصميم المخصص إلى الصيانة على مستوى الوطن، نقدم أنظمة التبريد الأكثر موثوقية في الجزائر.",
        coldRooms: {
          title: "غرف تبريد مخصصة",
          desc: "حلول إيجابية (+10 درجة مئوية) وسلبية (-20 درجة مئوية) مصممة خصيصاً لمتطلبات درجة الحرارة والحجم الخاصة بك."
        },
        installation: {
          title: "تركيب احترافي",
          desc: "إعداد احترافي من قبل فنيين معتمدين لضمان الأداء الأمثل وكفاءة الطاقة."
        },
        stats: {
          badge: "درجة الموثوقية",
          title: "+14",
          subtitle: "عاماً من التميز",
          desc: "موثوق به من قبل مئات الشركات في جميع ولايات الجزائر الـ 58."
        }
      },
      process: {
        title: "رحلة التبريد الخاصة بك، مبسطة.",
        desc: "نحن نتولى تعقيدات التبريد الصناعي حتى تتمكن من التركيز على تنمية عملك.",
        steps: [
          {
            title: "التصميم والدراسة",
            desc: "نحن نحلل احتياجاتك لإنشاء مخطط مخصص محسن لصناعتك المحددة."
          },
          {
            title: "التركيب الدقيق",
            desc: "يتولى فريقنا الإعداد الكامل، من الألواح إلى وحدات التبريد المتقدمة، دون أي توقف."
          },
          {
            title: "دعم مدى الحياة",
            desc: "مراقبة وصيانة مستمرة لضمان عدم تعطل أنظمتك أبداً."
          }
        ]
      },
      features: {
        title: "تمكين مستقبلك الصناعي",
        desc: "استكشف الميزات الرئيسية المصممة لتبسيط وتأمين وتعزيز عملك.",
        items: [
          { title: "وصول آمن", desc: "أنظمة مراقبة متقدمة مع تنبيهات درجة الحرارة في الوقت الفعلي." },
          { title: "تبريد فوري", desc: "ضواغط عالية الأداء للتحكم السريع في درجة الحرارة." },
          { title: "رؤى ذكية", desc: "تقارير استهلاك الطاقة لمساعدتك على تحسين التكاليف." },
          { title: "لوجستيات وطنية", desc: "تسليم الخدمات وقطع الغيار في جميع ولايات الجزائر الـ 58." },
          { title: "معدات مخصصة", desc: "توريد ضواغط ومراوح ولوحات كهربائية متميزة." },
          { title: "دعم 24/7", desc: "فريق فني متخصص جاهز للصيانة الطارئة." }
        ]
      },
      cta: {
        title: "جاهز لتحسين",
        highlight: "تخزينك البارد؟",
        desc: "انضم إلى مئات الشركات الجزائرية التي تثق في REFRID لاحتياجات التبريد الحيوية الخاصة بها.",
        quote: "طلب عرض سعر",
        support: "اتصل بالدعم"
      },
      faq: {
        title: "هل لديك أسئلة؟",
        desc: "اعثر على حلول سريعة للاستفسارات الشائعة حول حلول التبريد لدينا.",
        items: [
          { q: "ما هي أنواع غرف التبريد التي تصممونها؟", a: "نحن متخصصون في غرف التبريد الإيجابية (0 إلى +10 درجة مئوية) والسلبية (-10 إلى -20 درجة مئوية)، بالإضافة إلى المستودعات الصناعية واسعة النطاق وأنفاق التجميد." },
          { q: "هل تقدمون الخدمة خارج الجزائر العاصمة؟", a: "نعم، تعمل REFRID على مستوى الوطن في جميع ولايات الجزائر الـ 58، وتقدم خدمات التركيب والصيانة أينما كنت." },
          { q: "ما هي الصناعات التي تخدمونها؟", a: "نحن نخدم مجموعة واسعة من القطاعات بما في ذلك الصناعات الغذائية، والزراعة، والرعاية الصحية (المستشفيات/الصيدليات)، والفنادق، وتجارة التجزئة واسعة النطاق." },
          { q: "كم يستغرق التركيب النموذجي؟", a: "تعتمد المدة على حجم المشروع، ولكن تركيب غرفة تبريد مخصصة قياسية يستغرق عادةً ما بين 5 إلى 14 يوم عمل من الموافقة على التصميم." },
          { q: "هل تقدمون صيانة للأنظمة الحالية؟", a: "بالتأكيد. نحن نقدم حزم صيانة شاملة وخدمات إصلاح طارئة لكل من تركيباتنا وأنظمة التبريد الحالية." }
        ]
      },
      footer: {
        desc: "شركة جزائرية رائدة متخصصة في تصميم وتركيب وصيانة حلول التخزين البارد المخصصة. أكثر من 14 عاماً من التميز الصناعي.",
        company: "الشركة",
        links: ["من نحن", "الخدمات", "المشاريع", "اتصل بنا"],
        contact: "اتصل بنا",
        address: "الجزائر العاصمة، الجزائر",
        rights: "© 2026 REFRID الجزائر. جميع الحقوق محفوظة.",
        crafted: "صنع للتميز"
      },
      industries: {
        agriculture: "الزراعة",
        foodIndustry: "الصناعات الغذائية",
        hospitals: "المستشفيات",
        hotels: "الفنادق",
        retail: "تجارة التجزئة",
        pharma: "الصيدلة"
      },
      stats: {
        wilayas: "ولاية",
        reliability: "موثوقية"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
