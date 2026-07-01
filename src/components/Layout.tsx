import FooterSimple from '@/components/sections/footer/FooterSimple';
import NavbarInline from '@/components/ui/NavbarInline';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
  {
    "name": "الرئيسية",
    "href": "#"
  },
  {
    "name": "عن خدماتنا",
    "href": "#about"
  },
  {
    "name": "المميزات",
    "href": "#features"
  },
  {
    "name": "تواصل معنا",
    "href": "#contact"
  },
  {
    "name": "Hero",
    "href": "#hero"
  },
  {
    "name": "Services",
    "href": "#services"
  },
  {
    "name": "Metrics",
    "href": "#metrics"
  }
];

  return (
    <StyleProvider buttonVariant="arrow" siteBackground="gridDots" heroBackground="lightRaysCenter">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarInline
      logo="L'Élégance Marocaine"
      ctaButton={{
        text: "احجز خدمتك",
        href: "#contact",
      }}
     navItems={navItems} />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterSimple
      brand="L'Élégance Marocaine"
      columns={[
        {
          title: "منتجاتنا",
          items: [
            {
              label: "حقائب نسائية",
              href: "#",
            },
            {
              label: "مجوهرات وإكسسوارات",
              href: "#",
            },
          ],
        },
        {
          title: "اتصل بنا",
          items: [
            {
              label: "الدار البيضاء، المغرب",
              href: "#",
            },
          ],
        },
      ]}
      copyright="© 2024 L'Élégance Marocaine. جميع الحقوق محفوظة."
      links={[
        {
          label: "سياسة الخصوصية",
          href: "#",
        },
        {
          label: "شروط الاستخدام",
          href: "#",
        },
      ]}
    />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}
