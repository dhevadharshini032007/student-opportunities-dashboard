import React from 'react';

export default function FilterChips({ filters = [] }) {
  return (
    <div>
      {filters.map((f) => (
        <button key={f}>{f}</button>
      ))}
    </div>
  );
}
