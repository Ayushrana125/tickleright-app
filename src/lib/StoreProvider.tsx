import type { ReactNode } from 'react';

import { StoreContext, useAppStore } from './store';

export function StoreProvider({ children }: { children: ReactNode }) {
  const store = useAppStore();
  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}
