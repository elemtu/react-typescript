const withMT = require("@material-tailwind/react/utils/withMT");

module.exports = withMT({
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Make sure this covers your component files
    "./public/index.html",
    // ... any other paths
  ],
  // ... other configurations
});
