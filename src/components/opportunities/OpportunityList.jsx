import React from 'react';
import OpportunityCard from './OpportunityCard';

export default function OpportunityList({ items = [] }) {
  return (
    <section>
      {items.map((it) => (
        <OpportunityCard key={it.id} opportunity={it} />
      ))}
    </section>
  );
}
