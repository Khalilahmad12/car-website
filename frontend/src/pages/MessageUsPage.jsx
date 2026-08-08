import React, { useEffect } from 'react';
import MessageUsSection from '../modules/contact/MessageUsSection';

export default function MessageUsPage({ onBack, ...headerFooterNavProps }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return <MessageUsSection onBack={onBack} {...headerFooterNavProps} />;
}
