import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ""); // ← Load .env file dựa trên mode (development / production)

  // Lấy URL từ env, fallback nếu thiếu
  const authBackend = env.VITE_BACKEND_URL || "http://10.0.10.55:2030";
  // const hisBackend = env.VITE_BACKEND_HIS_URL || "http://10.0.0.35:7770";

  return {
    plugins: [
      react(),  // Plugin chính cho React (JSX, fast refresh, ...)
      svgr({    // Biến SVG thành React component (dùng <ReactComponent />)
        svgrOptions: {
          icon: true,
          exportType: "named",
          namedExport: "ReactComponent",
        },
      }),
    ],

    server: {                 // ← Chỉ áp dụng khi dev (npm run dev)
      port: 3000,             // Port dev server
      host: true,             // Cho phép truy cập từ mạng LAN (không chỉ localhost)
      cors: true,             // Bật CORS tạm thời cho dev
      proxy: {                // ← Phần quan trọng nhất cho dev: Proxy API
        // "/api/EMR": {
        //   target: hisBackend , // Ưu tiên HIS nếu có, fallback auth
        //   changeOrigin: true, // Thay header Host thành target (giúp backend nhận đúng)
        //   secure: false,      // Vì dùng HTTP không SSL
        //   rewrite: (path) => path.replace(/^\/api\/EMR/, '/api/EMR'), // Bỏ /api ở đầu path trước khi forward
        // },
        "/api": {
          //target: authBackend , // Ưu tiên HIS nếu có, fallback auth
          target: authBackend || "http://10.0.10.55:2030" ,
          changeOrigin: true, // Thay header Host thành target (giúp backend nhận đúng)
          secure: false,      // Vì dùng HTTP không SSL
          rewrite: (path) => path.replace(/^\/api/, ''), // Bỏ /api ở đầu path trước khi forward
          
          // RẤT QUAN TRỌNG: phải rewrite đúng đường dẫn
          //rewrite: (path) => path.replace(/^\/api/, env.VITE_SRC_SERVICES_PATIENT_URL),
        },
      },
    },

    // Đảm bảo biến được inject đúng vào code khi build
    define: {                                                             // Inject biến env vào code khi build (import.meta.env.VITE_XXX)
      //"import.meta.env.VITE_BACKEND_HIS_URL": JSON.stringify(hisBackend),
      "import.meta.env.VITE_BACKEND_URL": JSON.stringify(authBackend),
    },
  };
});


// Khai báo kiểu cho process.env
// interface ProcessEnv {
//   VITE_BACKEND_URL?: string;
// }
// declare const process: { env: ProcessEnv };

// export default defineConfig({
//   plugins: [
//     react(),
//     svgr({
//       svgrOptions: {
//         icon: true,
//         // This will transform your SVG to a React component
//         exportType: "named",
//         namedExport: "ReactComponent",
//       },
//     }),
//   ],
//   // Cấu hình server để proxy API requests
//   server: {
//     port: 3000,
//     proxy: {
//       "/api": {
//         target: process.env.VITE_BACKEND_URL || "http://10.0.10.55:2030" ,
//        // "http://10.0.10.55:8888", // Fallback nếu biến không tồn tại
//         changeOrigin: true,
//         rewrite: (path) => path.replace(/^\/api/, ""),
//       },
//     },
//   },
//   define: {
//     "import.meta.env.VITE_BACKEND_URL" : JSON.stringify(process.env.VITE_BACKEND_URL),
//   },
// });
