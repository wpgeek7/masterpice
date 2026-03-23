import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'

// Maps figma asset IDs to local public image files
const figmaAssetMap: Record<string, string> = {
  '54406c1222f99dc6689e397d0608fb3a79b7569e': '/images/logo.png',            // Masterpiece logo
  '66432a2f134dc7d8bc98e5839beda46af5e2f74f': '/images/welcome-text.png',    // "Welcome" script text
  '4e5268adf1020cf678bd15ac554dc266afc29f36': '/images/welcome-graphic.png', // Welcome decorative graphic
  'd3da3facd252df7810432a8b78d56307271e6dfc': '/images/hero.png',             // Hero background (artist photo)
  '95c278149e0ba54ae619d8e35f765d8d1e4361a0': '/images/agnieszka.png',        // About/Meet Agnieszka photo
  '0c636146a977f9cf663787877e3b93ca5eac789c': '/images/service-brows-main.png',
  'd8d598fa6ba3a46d2b98b4224fd3fe939b60c4ed': '/images/service-eyes-main.png',
  'd31be00b1b75bbc751211235e698be72b89e6053': '/images/service-lips-main.png',
  'ce3c0b4026245ae8a2eb4a0a17519105a8615e31': '/images/service-ombre-brows.png',
  'ec1eabc3ed934779b54a7fa70f9d64132eed32ce': '/images/service-powder-brows.png',
  '68c79e540d69de6498002f1a79a82f70416bb2a0': '/images/service-lip-blush.png',
  '8cf45ca2c9a15ab779e884cfc1d480c711073bb0': '/images/service-lip-neutralization.png',
  '6f32789acba5f06f2b72fa16e41bac7459f5486c': '/images/service-full-lip-color.png',
  'dfbc024f0f376e3badada3b7e61469e498a7d680': '/images/service-permanent-eyeliner.png',
  'd76e7b44d3d6000dacb202c66a78785d0bbf2a3b': '/images/service-shaded-eyeliner.png',
  'f7db7175953b9f45bc099a8ca143ecc055842e44': '/images/service-winged-liner.png',
  'c07bb9fdd7d920a08a445e750773bf9434baf942': '/images/service-lash-lift.png',
  '234c8e4e39ea80854764cacd28ea3b449b38035b': '/images/service-lash-enhancement.png',
};

function figmaAssetPlugin(): Plugin {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        return '\0figma-asset:' + id.slice('figma:asset/'.length)
      }
    },
    load(id) {
      if (id.startsWith('\0figma-asset:')) {
        const assetId = id.slice('\0figma-asset:'.length).replace('.png', '').replace('.jpg', '').replace('.webp', '')
        const localPath = figmaAssetMap[assetId]
        if (localPath) {
          return `export default "${localPath}"`
        }
        return `export default "https://placehold.co/800x600/f5f0eb/c9a96e?text=Image"`
      }
    },
  }
}

export default defineConfig({
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
    figmaAssetPlugin(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },
})
