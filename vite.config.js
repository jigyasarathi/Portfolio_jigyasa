import {defineConfig,loadEnv} from 'vite';
import react from '@vitejs/plugin-react';

// Serves api/chat.js during `npm run dev`, as Vercel does in production.
const api=mode=>({name:'local-api',configureServer(server){
  Object.assign(process.env,loadEnv(mode,process.cwd(),'GEMINI_'));
  server.middlewares.use('/api/chat',async(req,res)=>(await server.ssrLoadModule('/api/chat.js')).default(req,res));
}});
export default defineConfig(({mode})=>({plugins:[react(),api(mode)]}));
