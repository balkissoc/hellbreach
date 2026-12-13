import { defineConfig } from 'vite';
// GitHub project-site base, also used by Vite preview during smoke testing.
export default defineConfig({base:'/hellbreach/',build:{target:'es2022',sourcemap:false,cssCodeSplit:false,rollupOptions:{output:{inlineDynamicImports:true}}}});
