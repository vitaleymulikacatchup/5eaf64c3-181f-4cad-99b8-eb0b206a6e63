"use client";

import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import MediaSplitAbout from '@/components/sections/about/MediaSplitAbout';
import MetricCardSix from '@/components/sections/metrics/MetricCardSix';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import SocialProofTwo from '@/components/sections/socialProof/SocialProofTwo';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import { ThemeProvider } from '@/providers/themeProvider/ThemeProvider';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="sharp"
      contentWidth="small"
      sizing="smallSizeLargeTitles"
      background="none"
      cardStyle="glass-outline-light"
      primaryButtonStyle="outline"
      secondaryButtonStyle="outline"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Ukraine Info"
          navItems={[
            { name: "Situation", id: "situation" },
            { name: "Resources", id: "resources" },
            { name: "FAQ", id: "faq" },
            { name: "Help", id: "contact" }
          ]}
          button={{
            text: "Support Now",
            href: "https://www.icrc.org"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardRotatedCarousel
          title="Understanding the Crisis in Ukraine"
          description="Get informed about the ongoing humanitarian crisis, its impact on millions of people, and how you can contribute to relief efforts and aid"
          tag="Global Crisis"
          buttons={[
            { text: "Learn More", href: "#situation" },
            { text: "How to Help" }
          ]}
          carouselItems={[
            {
              id: "carousel-1",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766414649453-oidz7mv3.jpg",
              imageAlt: "buildings, houses, ukraine, flag, kiev, city, architecture"
            },
            {
              id: "carousel-2",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766414650514-j2lxoare.jpg",
              imageAlt: "ukraine, demonstration, protest, war, conflict, people, solidarity"
            },
            {
              id: "carousel-3",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766414651419-kadbci9c.jpg",
              imageAlt: "carpathians, ukraine, mountains, nature, landscape, village, countryside, rustic"
            },
            {
              id: "carousel-4",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766414652451-w4lcexu1.jpg",
              imageAlt: "ukraine, wheat, field, nature, corn, harvest, sky, landscape"
            },
            {
              id: "carousel-5",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766414653540-d9l9qoms.jpg",
              imageAlt: "river, buildings, street, kiev, ukraine, europe, city, cityscape"
            },
            {
              id: "carousel-6",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766152806803-vofe42ih.jpg",
              imageAlt: "ukraine, ukrainian flag, dove, peace, dove of peace, ukraine flag, ukrainian national colors, solidarity, humanitarian aid, banner, compassion, cohesion"
            }
          ]}
          autoPlay={true}
          autoPlayInterval={4000}
        />
      </div>

      <div id="situation" data-section="situation">
        <MetricCardSix
          title="Current Situation Overview"
          description="Key humanitarian impact and crisis statistics as of the latest reports"
          metrics={[
            {
              id: "1",
              value: "6M+",
              tag: "Displaced",
              title: "People displaced from their homes"
            },
            {
              id: "2",
              value: "15M+",
              tag: "Affected",
              title: "People in need of humanitarian aid"
            },
            {
              id: "3",
              value: "17%",
              tag: "Infrastructure",
              title: "Destruction of critical infrastructure"
            },
            {
              id: "4",
              value: "1000+",
              tag: "Daily",
              title: "Civilian casualties reported monthly"
            }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          containerStyle="default"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="about" data-section="about">
        <MediaSplitAbout
          title="Background and Context"
          description="Ukraine, located in Eastern Europe, has been experiencing conflict since 2014. The situation escalated significantly with a full-scale invasion in February 2022, resulting in one of the largest humanitarian crises in modern Europe. Millions have been displaced, and critical infrastructure has been heavily damaged. The international community continues to provide support through humanitarian aid, medical assistance, and advocacy for peace."
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766414655161-rjmlf03t.jpg"
          imageAlt="Ukraine map and context"
          imagePosition="right"
          buttons={[
            { text: "Verified Sources", href: "#resources" }
          ]}
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="resources" data-section="resources">
        <SocialProofTwo
          title="Trusted Organizations Working on the Ground"
          description="International organizations providing verified information, humanitarian aid, and medical assistance to those affected by the crisis"
          logos={[
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp"
          ]}
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFive
          title="Stories from Those Affected"
          description="Real accounts from people experiencing the humanitarian crisis and those working to provide relief"
          testimonials={[
            {
              id: "1",
              name: "Olena Kovalenko, Humanitarian Aid Worker",
              date: "Date: January 2025",
              title: "Making a difference in the midst of crisis",
              quote: "Every day we witness the resilience of the Ukrainian people. Despite the ongoing challenges, we continue to provide medical assistance and humanitarian aid to those in need. International support has been crucial in our efforts.",
              tag: "Aid Worker",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766414656361-eje08oon.jpg",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766414656361-eje08oon.jpg",
              avatarAlt: "Olena Kovalenko",
              imageAlt: "Humanitarian aid work"
            },
            {
              id: "2",
              name: "Dmytro Shevchenko, Displaced Resident",
              date: "Date: December 2024",
              title: "Finding hope in difficult times",
              quote: "My family was displaced from our home. Thanks to organizations providing shelter and humanitarian assistance, we found safety. We remain hopeful that peace will return to our country.",
              tag: "Survivor",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766414657405-x23b3fwh.jpg",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766414657405-x23b3fwh.jpg",
              avatarAlt: "Dmytro Shevchenko",
              imageAlt: "Displaced resident"
            },
            {
              id: "3",
              name: "Dr. Natalia Savenko, Medical Professional",
              date: "Date: January 2025",
              title: "Healthcare in crisis conditions",
              quote: "We are doing everything possible to maintain healthcare services. Medical supplies are limited, but international organizations have provided critical support. Every patient we help is a victory.",
              tag: "Doctor",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766414658266-l4u15ixe.jpg",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766414658266-l4u15ixe.jpg",
              avatarAlt: "Dr. Natalia Savenko",
              imageAlt: "Medical professional"
            },
            {
              id: "4",
              name: "Kyrylo Petrov, Volunteer Coordinator",
              date: "Date: January 2025",
              title: "Community solidarity in action",
              quote: "The Ukrainian spirit remains unbroken. Volunteers from around the world have joined our efforts to support those affected. Together, we are building resilience and hope for a better future.",
              tag: "Volunteer",
              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766414659120-eimw67fb.jpg",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766414659120-eimw67fb.jpg",
              avatarAlt: "Kyrylo Petrov",
              imageAlt: "Volunteer coordinator"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Find answers to common questions about the situation in Ukraine and how you can help"
          faqs={[
            {
              id: "1",
              title: "What is the current situation in Ukraine?",
              content: "Ukraine is experiencing a significant humanitarian crisis following the full-scale invasion in February 2022. Millions have been displaced, critical infrastructure has been damaged, and numerous civilians require humanitarian aid and medical assistance. The international community continues to provide support."
            },
            {
              id: "2",
              title: "How many people have been affected?",
              content: "Over 15 million people are estimated to be in need of humanitarian aid. Approximately 6 million people have been internally displaced, and millions more have fled to neighboring countries as refugees seeking safety."
            },
            {
              id: "3",
              title: "What humanitarian aid is being provided?",
              content: "International organizations including the ICRC, UNHCR, Doctors Without Borders, UNICEF, and the World Food Programme provide medical assistance, shelter, food, water, and other critical humanitarian services to those affected."
            },
            {
              id: "4",
              title: "How can I contribute to relief efforts?",
              content: "You can support through donations to established humanitarian organizations, volunteering your time and skills, raising awareness about the crisis, advocating for policy support, or providing specialized professional assistance."
            },
            {
              id: "5",
              title: "Where can I find verified information?",
              content: "Reliable sources include the United Nations, International Committee of the Red Cross (ICRC), Doctors Without Borders, major news organizations with on-the-ground reporting, and official Ukrainian government communications."
            },
            {
              id: "6",
              title: "What are the main challenges for humanitarian workers?",
              content: "Challenges include limited access to affected areas, damaged infrastructure, shortage of medical supplies, safety risks, and the massive scale of humanitarian needs that exceed available resources."
            }
          ]}
          textPosition="left"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Get Involved"
          title="Stay Informed and Support Relief Efforts"
          description="Subscribe to receive updates on the situation, relief efforts, and ways you can contribute to helping those affected by the crisis in Ukraine"
          useInvertedBackground="noInvert"
          inputPlaceholder="Enter your email address"
          buttonText="Subscribe"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="Ukraine Info"
          columns={[
            {
              title: "Resources",
              items: [
                { label: "ICRC", href: "https://www.icrc.org" },
                { label: "UNHCR", href: "https://www.unhcr.org" },
                { label: "Doctors Without Borders", href: "https://www.msf.org" }
              ]
            },
            {
              title: "Information",
              items: [
                { label: "Current Situation", href: "#situation" },
                { label: "Background", href: "#about" },
                { label: "FAQ", href: "#faq" }
              ]
            },
            {
              title: "Support",
              items: [
                { label: "How to Help", href: "#contact" },
                { label: "Verified Organizations", href: "#resources" },
                { label: "Contact Us", href: "#contact" }
              ]
            }
          ]}
          copyrightText="© 2025 Ukraine Info. Dedicated to raising awareness about the humanitarian crisis in Ukraine."
        />
      </div>
    </ThemeProvider>
  );
}
