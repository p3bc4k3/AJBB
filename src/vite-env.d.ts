/// <reference types="vite/client" />

/** Année du build : celle du HTML déjà écrit, corrigée ensuite dans le navigateur. */
declare const __ANNEE__: number;

declare module 'virtual:albums' {
  const albums: { id: string; displayName: string; photos: string[]; lourdes: string[] }[];
  export default albums;
}

declare module 'virtual:albums-resume' {
  const albums: { id: string; displayName: string; couverture: string }[];
  export default albums;
}
