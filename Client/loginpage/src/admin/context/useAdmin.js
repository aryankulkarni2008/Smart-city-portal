import { useContext } from 'react';
import { AdminContext } from './adminContextObject.js';

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used inside an AdminProvider.');
  }
  return context;
}
