declare module "prisma/config" {
  // Minimal typing for `defineConfig` used in prisma.config.ts
  export function defineConfig<T = any>(config: T): T;
  export default defineConfig;
}
