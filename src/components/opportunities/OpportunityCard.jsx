import React from 'react';

export default function OpportunityCard({ opportunity }) {
  return (
    <article>
      <h3>{opportunity?.title || 'Opportunity'}</h3>
    </article>
  );
}
