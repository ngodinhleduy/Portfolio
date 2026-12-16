import { defineConfig } from 'vite';

// Đường dẫn tương đối để bản build chạy được dưới /<tên-repo>/ trên GitHub Pages.
export default defineConfig({ base: './' });
