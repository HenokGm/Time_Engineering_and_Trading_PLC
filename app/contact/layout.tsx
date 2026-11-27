import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us & Quotation Desk | Time Engineering PLC',
  description: 'Contact Time Engineering PLC on Ethio-China Friendship Road, Addis Ababa, Ethiopia. Phone +251 114 424570 or WhatsApp +251 911 424570 for fast quotes.',
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
