import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [
      react(),
      svgr({
        svgrOptions: {
          icon: true,
          exportType: "named",
          namedExport: "ReactComponent",
        },
      }),
    ],

    server: {
      port: 3000,
      host: true, // quan trọng: để localhost:3000 nhận proxy
      //cors: true, // bật CORS tạm thời để test
      proxy: {
        "/api": {
          //target: env.VITE_BACKEND_URL || "http://10.0.10.55:2030",
          //target: env.VITE_BACKEND_HIS_URL || "http://10.0.0.35:7770",
          target: env.VITE_BACKEND_HIS_URL,
          changeOrigin: true,
          secure: false,
          //rewrite: (path) => path.replace(/^\/api/, ""),
          // RẤT QUAN TRỌNG: phải rewrite đúng đường dẫn
          rewrite: (path) => path.replace(/^\/api/, env.VITE_SRC_SERVICES_PATIENT_URL),
        },
      },
    },

    // Đảm bảo biến được inject đúng vào code khi build
    define: {
      "import.meta.env.VITE_BACKEND_HIS_URL": JSON.stringify(
        //env.VITE_BACKEND_URL || "http://10.0.10.55:2030"),
        "http://10.0.0.35.5770"),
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
