import React from 'react';
import { useParams } from 'react-router-dom';
import mock from '../data/mock/opportunities';

export default function OpportunityDetail() {
  const { id } = useParams();
  const item = mock.find((m) => String(m.id) === String(id));

  return (
    <article>
      <h1>{item?.title || 'Opportunity Detail'}</h1>
    </article>
  );
}
