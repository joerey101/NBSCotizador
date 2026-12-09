/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_ANON_KEY?: string; // clave publishable (sb_publishable_…), NUNCA la secret
}

// El catálogo (catalogo_maestro.json, ~37 MB) es demasiado grande para que TypeScript lo
// analice: lo carga Vite y se tipa en src/data/catalogo.ts (as Catalogo).
declare module "*.json" {
  const valor: unknown;
  export default valor;
}
