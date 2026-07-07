import React from 'react';
import OpportunityList from '../components/opportunities/OpportunityList';
import mock from '../data/mock/opportunities';

export default function Opportunities() {
  return (
    <main>
      <h1>Opportunities</h1>
      <OpportunityList items={mock} />
    </main>
  );
}
