/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",        // الصفحة الرئيسية
    "./src/**/*.{js,jsx}"  // جميع ملفات React داخل src
  ],
  theme: {
    extend: {},            // هنا تقدر تزيد custom colors, fonts, etc.
  },
  plugins: [],             // هنا يمكن تزيد plugins Tailwind إلا بغيت
};
