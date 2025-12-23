import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({mode}) => {
  const env = {...process.env, ...loadEnv(mode, process.cwd(), "VITE_")};
  return {
    plugins: [react()],
    build: {
      sourcemap: env.VITE_GENERATE_SOURCEMAP==='true',
      rollupOptions: {
        output: {
          format: "es",
          globals: {
            react: "React",
            'react-dom': "ReactDOM"
          },
          manualChunks(id) {
            if (/projectEnvVariables.ts/.test(id)) {
              return "projectEnvVariables";
            }
          }
        }
      }
    }
  }
})
