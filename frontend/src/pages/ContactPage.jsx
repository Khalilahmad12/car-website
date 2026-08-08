import React, { useEffect } from 'react';
import ContactSection from '../modules/contact/ContactSection';

export default function ContactPage({ onBack, ...headerFooterNavProps }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return <ContactSection onBack={onBack} {...headerFooterNavProps} />;
}
