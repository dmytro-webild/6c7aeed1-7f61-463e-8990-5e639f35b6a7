import AboutMediaOverlay from '@/components/sections/about/AboutMediaOverlay';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqTabbedAccordion from '@/components/sections/faq/FaqTabbedAccordion';
import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import FeaturesMediaCarousel from '@/components/sections/features/FeaturesMediaCarousel';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import MetricsFeatureCards from '@/components/sections/metrics/MetricsFeatureCards';
import TestimonialColumnMarqueeCards from '@/components/sections/testimonial/TestimonialColumnMarqueeCards';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroOverlay
      tag="استشارة مجانية"
      title="أفضل خدمات تركيب إكسسوارات وسياج في المغرب"
      description="نقدم لكم حلولاً احترافية لتركيب السياج والإكسسوارات المعدنية التي تجمع بين الأمان والجمالية العصرية. احصل الآن على استشارة مجانية في الموقع أو عرض سعر مخصص لتأمين وتجميل منزلك في المغرب."
      primaryButton={{
        text: "احصل على استشارة مجانية",
        href: "#contact",
      }}
      secondaryButton={{
        text: "اطلب عرض سعر مخصص",
        href: "#services",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/woman-sitting-with-suitcase-park_23-2148328848.jpg"
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutMediaOverlay
      tag="من نحن"
      title="خبرة تضمن الجودة"
      description="نحن متخصصون في تركيب سياج وإكسسوارات نسائية للمنازل في المغرب، نحرص على تقديم تصاميم تعزز من خصوصية منزلك وتضيف لمسة جمالية وفخامة."
      imageSrc="http://img.b2bpic.net/free-photo/bearded-man-riding-bicycle-near-fence_23-2147713871.jpg"
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="features" data-section="features">
    <SectionErrorBoundary name="features">
          <FeaturesMediaCarousel
      tag="لماذا تختارنا"
      title="جودة لا تضاهى"
      description="خدماتنا تتميز بالمتانة والتصميم الرائع"
      items={[
        {
          title: "مواد عالية الجودة",
          description: "نستخدم أفضل أنواع المعدن والمواد المقاومة للصدأ.",
          buttonIcon: "CheckCircle",
          imageSrc: "http://img.b2bpic.net/free-photo/metal-surface-with-lines-rust_23-2148399302.jpg",
        },
        {
          title: "تصاميم عصرية",
          description: "لمسات تجمع بين التراث المغربي والتصاميم العصرية.",
          buttonIcon: "Sparkles",
          imageSrc: "http://img.b2bpic.net/free-photo/young-girl-pajamas-with-pillow-relaxes-garden_72229-600.jpg",
        },
        {
          title: "دقة في التركيب",
          description: "فريقنا يهتم بأدق التفاصيل لضمان أمان طويل الأمد.",
          buttonIcon: "Shield",
          imageSrc: "http://img.b2bpic.net/free-photo/disabled-fencers-special-equipment-fighting-from-their-wheelchairs_23-2149229555.jpg",
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="services" data-section="services">
    <SectionErrorBoundary name="services">
          <FeaturesImageBento
      tag="خدماتنا"
      title="تشكيلة السياج المعدني"
      description="استكشف خدماتنا لتركيب سياج احترافي ومعدني بجودة عالية."
      items={[
        {
          title: "سياج عصري للمنازل",
          description: "أمان وخصوصية كاملة لمنزلك.",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-minimal-background-with-floor_23-2149207692.jpg",
        },
        {
          title: "سياج معدني مزخرف",
          description: "جمالية كلاسيكية فخمة.",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-background-bench-made-metal-bars-park-idea-background-screensaver-article-about-travel-urban-environment_166373-3096.jpg",
        },
        {
          title: "سياج أمني متين",
          description: "حماية قصوى لكل مساحاتك.",
          imageSrc: "http://img.b2bpic.net/free-photo/shadows-made-by-daylight-city-with-architecture_23-2149451203.jpg",
        },
        {
          title: "سياج حديدي مشغول",
          description: "دقة في الصناعة وتفاصيل جذابة.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-leaning-garden-fence-with-holding-travelling-suitcase-bag-outdoors_23-2148221980.jpg",
        },
        {
          title: "سياج بلمسات عصرية",
          description: "بساطة وأناقة في التصميم.",
          imageSrc: "http://img.b2bpic.net/free-photo/metal-fence-shadow-balcony-with-view-grassy-field-sunny-day_181624-2835.jpg",
        },
        {
          title: "سياج خارجي فاخر",
          description: "أفضل المواد لمقاومة العوامل الجوية.",
          imageSrc: "http://img.b2bpic.net/free-vector/luxury-golden-decorative-banners_23-2147549565.jpg",
        },
        {
          title: "تركيب سياج مخصص",
          description: "تصاميم حسب طلبك واحتياجك.",
          imageSrc: "http://img.b2bpic.net/free-photo/fashion-bearded-hipster-posing-fence-style-diversity_482257-36988.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsFeatureCards
      tag="إنجازاتنا"
      title="أرقام تتحدث عن جودتنا"
      description="نحن نفخر بما حققناه من ثقة عملائنا في مختلف مدن المغرب."
      metrics={[
        {
          value: "٥٠٠+",
          title: "مشروع مكتمل",
          features: [
            "جودة معتمدة",
            "خدمة سريعة",
          ],
        },
        {
          value: "٩٨٪",
          title: "رضا عملاء",
          features: [
            "دقة المواعيد",
            "أمان تام",
          ],
        },
        {
          value: "١٠",
          title: "سنوات خبرة",
          features: [
            "مهارة عالية",
            "احترافية",
          ],
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialColumnMarqueeCards
      tag="آراء عملائنا"
      title="ماذا يقولون عنا"
      description="ثقتكم هي سر نجاحنا واستمراريتنا."
      testimonials={[
        {
          name: "فاطمة الزهراء",
          role: "ربة منزل",
          quote: "خدمة احترافية جداً، والنتيجة كانت أفضل من توقعاتي.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-blond-girl-happy-expression_1194-4509.jpg",
        },
        {
          name: "عمر بناني",
          role: "صاحب فيلا",
          quote: "تركيب دقيق وتصاميم فخمة تليق بمنزلنا الجديد.",
          imageSrc: "http://img.b2bpic.net/free-photo/old-embankment-along-seashore-sky-with-wisps-cloud-natural-concept-awaiting-winter-storm-season_166373-8779.jpg",
        },
        {
          name: "سارة المراكشي",
          role: "مصممة ديكور",
          quote: "أنصح بهذا الفريق لأي شخص يبحث عن جودة وأمان.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-doing-fencing_23-2148993511.jpg",
        },
        {
          name: "ياسين الإدريسي",
          role: "مهندس",
          quote: "عمل نظيف، سريع، وتفاصيل دقيقة في السياج.",
          imageSrc: "http://img.b2bpic.net/free-photo/shiny-color-beautiful-part-modern_1328-185.jpg",
        },
        {
          name: "ليلى علوي",
          role: "مستشارة",
          quote: "سياج رائع أضاف لمسة من الأناقة والخصوصية لفيلا العائلة.",
          imageSrc: "http://img.b2bpic.net/free-photo/men-shaking-hands-medium-shot_23-2148920605.jpg",
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqTabbedAccordion
      tag="أسئلة شائعة"
      title="هل لديك استفسار؟"
      description="إليك الإجابات على الأسئلة الأكثر شيوعاً."
      categories={[
        {
          name: "عام",
          items: [
            {
              question: "هل تتوفر خدماتكم في كافة المدن؟",
              answer: "نعم، نغطي معظم المدن الرئيسية في المغرب.",
            },
            {
              question: "ما هي مدة التركيب؟",
              answer: "تعتمد المدة على حجم المشروع، لكننا نحرص على السرعة والاحترافية.",
            },
          ],
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="ابدأ الآن"
      text="هل أنت مستعد لتركيب سياج احترافي ومميز لمنزلك؟ تواصل معنا اليوم."
      primaryButton={{
        text: "تواصل معنا عبر واتساب",
        href: "https://wa.me/212600000000",
      }}
      secondaryButton={{
        text: "طلب عرض سعر",
        href: "#",
      }}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
