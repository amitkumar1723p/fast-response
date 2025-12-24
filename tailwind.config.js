// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }


/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        /* 🔹 Body text → Inter 500 (Medium) */
        body: ["Inter-Medium"],

        /* 🔹 Headings / Buttons → Poppins 600 (SemiBold) */
        heading: ["Poppins-SemiBold"],

        /* (Optional – agar future me chahiye) */
        interRegular: ["Inter-Regular"],
        poppinsBold: ["Poppins-Bold"],
      },
    },
  },
  plugins: [],
};

