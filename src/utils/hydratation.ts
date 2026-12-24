import { useSyncExternalStore } from 'react';

const sansAbonnement = () => () => {};

/**
 * Faux pendant le rendu du HTML au build et la reprise de ce HTML par React,
 * vrai ensuite. Pour ce qui dépend de la date, de l'adresse ou du navigateur.
 */
export const useHydrate = () => useSyncExternalStore(sansAbonnement, () => true, () => false);
