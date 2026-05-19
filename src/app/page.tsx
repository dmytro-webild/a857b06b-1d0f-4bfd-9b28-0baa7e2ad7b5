"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import TeamCardFive from '@/components/sections/team/TeamCardFive';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="largeSmallSizeMediumTitles"
        background="circleGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Full Spectrum HVAC"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-static",
      }}
      title="Reliable Heating & Cooling When You Need It Most"
      description="Full Spectrum HVAC Service brings fast, professional comfort to Dedham homes year-round. When your heating fails or your AC needs attention, our friendly, experienced technicians respond quickly with honest service you can trust."
      buttons={[
        {
          text: "Call Now for Fast Service",
          href: "tel:5550123456",
        },
      ]}
      carouselItems={[
        {
          id: "1",
          imageSrc: "http://img.b2bpic.net/free-photo/professional-looking-freon-levels_482257-90904.jpg",
          imageAlt: "Technician inspecting HVAC system",
        },
        {
          id: "2",
          imageSrc: "http://img.b2bpic.net/free-photo/couple-fixing-damaged-bicycles_482257-109127.jpg",
          imageAlt: "Technician speaking with customer",
        },
        {
          id: "3",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-ventilation-system_23-2149281313.jpg",
          imageAlt: "Air conditioning unit",
        },
        {
          id: "4",
          imageSrc: "http://img.b2bpic.net/free-photo/meticulous-wiremen-expertly-refilling-freon-external-air-conditioner-while-using-manifold-measurement-device-closely-measure-pressure-hvac-system-ensuring-perfect-cooling-performance_482257-68069.jpg",
          imageAlt: "Heating maintenance service",
        },
        {
          id: "5",
          imageSrc: "http://img.b2bpic.net/free-photo/hanging-ceiling-lamp_1339-5367.jpg",
          imageAlt: "Technician checking furnace",
        },
        {
          id: "6",
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-worker-sweeping-away-loose-debris-accumulated-around-air-conditioner-base-trained-engineer-cleaning-hvac-system-body-control-panel-with-dusting-brush-tool-remove-loose-dirt_482257-70162.jpg",
          imageAlt: "Full Spectrum service van",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Dedham’s Trusted HVAC Partners Since 2005"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardEight
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Emergency Repairs",
          description: "Rapid response for heating and cooling failures.",
          imageSrc: "http://img.b2bpic.net/free-photo/male-worker-feeling-unwell-coughing-while-working-factory-coronavirus-pandemic_637285-12055.jpg",
        },
        {
          title: "Preventative Maintenance",
          description: "Scheduled tune-ups to extend equipment life.",
          imageSrc: "http://img.b2bpic.net/free-photo/technician-looking-refrigerant-leaks_482257-85108.jpg",
        },
        {
          title: "System Installations",
          description: "Expert guidance on high-efficiency modern units.",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-smiley-people-sitting-couch_23-2149335088.jpg",
        },
      ]}
      title="Full Spectrum Comfort Solutions"
      description="We keep your home running comfortably with dependable, expert service designed for Dedham homeowners."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "1",
          value: "15+",
          title: "Years Serving Dedham",
          items: [
            "Local expertise",
            "Trusted heritage",
          ],
        },
        {
          id: "2",
          value: "24/7",
          title: "Emergency Support",
          items: [
            "Always on call",
            "Fast response",
          ],
        },
        {
          id: "3",
          value: "100%",
          title: "Satisfaction Guaranteed",
          items: [
            "Top-tier service",
            "Happy clients",
          ],
        },
      ]}
      title="Our Commitment to Quality"
      description="Numbers reflect our commitment to the Dedham community."
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      team={[
        {
          id: "1",
          name: "John Smith",
          role: "Lead Technician",
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-worker-photovoltaics-factory-closing-deal_482257-125141.jpg",
        },
        {
          id: "2",
          name: "Sarah Miller",
          role: "HVAC Specialist",
          imageSrc: "http://img.b2bpic.net/free-photo/man-electrical-technician-working-switchboard-with-fuses-uses-tablet_169016-24154.jpg",
        },
        {
          id: "3",
          name: "Mike Johnson",
          role: "Maintenance Pro",
          imageSrc: "http://img.b2bpic.net/free-photo/coworkers-refill-air-conditioner-freon_482257-90737.jpg",
        },
      ]}
      title="Meet Your Local HVAC Technicians"
      description="Professional, friendly experts dedicated to keeping your home comfortable."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          title: "Great Service",
          quote: "Full Spectrum saved us when the heater died in winter. So professional!",
          name: "Sarah D.",
          role: "Homeowner",
          imageSrc: "http://img.b2bpic.net/free-photo/man-having-online-meeting-work_23-2148940749.jpg",
        },
        {
          id: "2",
          title: "Always Reliable",
          quote: "They’ve been managing our HVAC for years. Always friendly and on time.",
          name: "Robert B.",
          role: "Homeowner",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-asian-woman-feels-warmth-hugs-herself-with-pleased-face-expression-warming-up_1258-191424.jpg",
        },
        {
          id: "3",
          title: "Fast & Honest",
          quote: "Professional, honest advice on our system upgrade. Highly recommended.",
          name: "Emily P.",
          role: "Homeowner",
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-young-carpenter-working-with-experienced-man_329181-15627.jpg",
        },
        {
          id: "4",
          title: "Expert Knowledge",
          quote: "The technician explained everything clearly. Fixed our AC immediately.",
          name: "Tom K.",
          role: "Homeowner",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-pretty-delivery-woman-uniform-holds-hands-open-isolated-orange-wall_141793-65954.jpg",
        },
        {
          id: "5",
          title: "Top-Tier Work",
          quote: "Best HVAC team in the Dedham area. Exceptional work and service.",
          name: "Laura G.",
          role: "Homeowner",
          imageSrc: "http://img.b2bpic.net/free-photo/healthy-domestic-pan-happy-cutting-beautiful_1303-3045.jpg",
        },
      ]}
      title="What Your Neighbors Say"
      description="Read why Dedham homeowners trust us with their comfort."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "How often should I tune up my system?",
          content: "We recommend seasonal maintenance twice a year—spring for AC and fall for heating.",
        },
        {
          id: "2",
          title: "Do you offer emergency services?",
          content: "Yes, our team is available 24/7 to address urgent heating and cooling failures.",
        },
        {
          id: "3",
          title: "Are your technicians licensed?",
          content: "Absolutely. All our technicians are fully licensed, insured, and experienced professionals.",
        },
      ]}
      sideTitle="Common Questions"
      sideDescription="Find quick answers to common HVAC inquiries."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Contact Us"
      title="Ready for Comfort?"
      description="Call or email us today to schedule your service or request an emergency visit."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Full Spectrum HVAC"
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Services",
              href: "#features",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Emergency Support",
              href: "#",
            },
            {
              label: "FAQs",
              href: "#",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
