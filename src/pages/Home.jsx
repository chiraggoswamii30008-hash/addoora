import React from 'react';
import PageWrapper from './PageWrapper';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';

export default function Home() {
  return (
    <PageWrapper>
      <Hero />
      <Marquee />
    </PageWrapper>
  );
}
