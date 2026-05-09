import React from 'react';
import PageWrapper from './PageWrapper';
import Services from '../components/Services';
import Why from '../components/Why';

export default function ServicesPage() {
  return (
    <PageWrapper>
      <Services />
      <Why />
    </PageWrapper>
  );
}
