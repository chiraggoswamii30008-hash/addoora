import React from 'react';
import './Marquee.css';

const items = [
  'STOP BEING A BORE',
  'BRANDING',
  'PERFORMANCE ADS',
  'SOCIAL MEDIA',
  'CREATIVE CAMPAIGNS',
  'CONTENT STRATEGY',
];

export default function Marquee() {
  const doubled = [...items, ...items];

  return (
    <div className="marquee-strip">
      <div className="marquee-inner">
        {doubled.map((item, i) => (
          <div className="marquee-item" key={i}>
            {item} <span className="marquee-dot" />
          </div>
        ))}
      </div>
    </div>
  );
}
