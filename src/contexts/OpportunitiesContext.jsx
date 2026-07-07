import React, { createContext, useState } from 'react';
import mock from '../data/mock/opportunities';

export const OpportunitiesContext = createContext({});

export function OpportunitiesProvider({ children }) {
  const [items] = useState(mock);

  return (
    <OpportunitiesContext.Provider value={{ items }}>
      {children}
    </OpportunitiesContext.Provider>
  );
}
