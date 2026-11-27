import React from 'react';
import { ArrowRightIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ServicePageTemplate } from '../components/ui/ServicePageTemplate';
import { Reveal } from '../components/ui/Reveal';
import { Section, SectionHeading } from '../components/ui/Section';
import { ServiceIcon } from '../components/ui/ServiceIcon';
import { images } from '../data/site';

const coordinatedServices = [
{ title: 'Audiology (Hearing)', to: '/pediatric-audiology', icon: 'ear' },
{ title: 'Speech & Language Therapy', to: '/speech-language-therapy', icon: 'speech' },
{ title: 'Occupational Therapy', to: '/occupational-therapy', icon: 'hand' },
{ title: 'Special Education', to: '/special-education', icon: 'book' },
{ title: 'Developmental Therapy', to: '/early-intervention', icon: 'baby' }] as const;

const areas = [
'Newborn and infant hearing assessment',
'Pediatric hearing evaluation',
'Behavioural audiometry',
'Play audiometry',
'OAE',
'Tympanometry',
'ABR / BERA',
'Hearing aid evaluation',
'Hearing aid fitting and programming',
'Hearing aid verification and follow-up',
'Cochlear implant rehabilitation support',
'Auditory skill development',
'Listening and communication support',
'School-age hearing assessment'];


export function PediatricAudiology() {
  return (
    <ServicePageTemplate
      seoTitle="Pediatric Audiologist in Nashik | Child Hearing Assessment | PARC"
      seoDescription="Pediatric audiology in Nashik at PARC: age-appropriate child hearing assessment, hearing aid fitting, cochlear implant rehabilitation support and ongoing audiological monitoring."
      eyebrow="Pediatric Audiology"
      h1="Pediatric Audiology & Child Hearing Care in Nashik"
      intro={
      <>
          <p>
            Hearing plays an important role in communication, speech and language development and
            learning.
          </p>
          <p>
            At PARC, pediatric audiology focuses on age-appropriate hearing assessment, interpretation,
            rehabilitation and ongoing monitoring.
          </p>
          <p>
            Our approach considers not only whether a child can hear, but how hearing may be affecting
            communication and everyday participation.
          </p>
        </>
      }
      image={images.audiology}
      imageAlt="A young child wearing soft headphones during a playful hearing assessment with an audiologist"
      areasTitle="Pediatric Audiology Services at PARC"
      areasIntro={
      <p>
          Which tests are used depends on the child&apos;s age, developmental stage and the reason for
          referral. Our audiologist will explain what each step involves.
        </p>
      }
      areas={areas}
      highlight="Hearing is not only about detecting sound. It is about how a child uses sound to communicate, learn and take part in everyday life."
      ctaLabel="Book a Pediatric Hearing Assessment"
      whatsappMessage="Hello PARC, I would like to book a pediatric hearing assessment for my child."
      children={
      <Section tone="soft">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Children's Development"
              title="Early Identification, Thoughtful Support"
              description={
              <>
                  <p>
                    Understanding a concern early can help families explore appropriate assessment
                    and support for their child.
                  </p>
                  <p>
                    When useful, professionals can coordinate across developmental areas so the
                    child's needs are considered together. Services may include:
                  </p>
                </>
              } />

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {coordinatedServices.map((service, index) =>
              <Reveal as="li" key={service.title} delay={Math.min(index * 0.04, 0.2)}>
                  <Link
                  to={service.to}
                  className="group flex h-full items-center gap-3 rounded-card border border-brand-100 bg-white p-4 shadow-ring transition-[transform,box-shadow,border-color] duration-200 ease-premium hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-soft">

                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-700">
                      <ServiceIcon name={service.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-display text-sm font-bold text-brand-700">
                      {service.title}
                    </span>
                    <ArrowRightIcon
                    className="ml-auto h-4 w-4 shrink-0 text-brand-300 transition-transform duration-200 ease-premium group-hover:translate-x-1 group-hover:text-brand-500"
                    strokeWidth={2.25} />

                  </Link>
                </Reveal>
              )}
            </ul>
          </div>

          <Reveal className="lg:col-span-5">
            <figure className="overflow-hidden rounded-panel border border-brand-100 bg-white p-2 shadow-lift sm:p-3">
              <img
                src="/multidisciplinary-services.png"
                alt="PARC professionals working together, featuring Audiology, Speech and Language, Occupational Therapy, Special Education, and Developmental Therapy"
                className="block h-auto w-full rounded-card"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </Reveal>
        </div>
      </Section>
      } />);


}