export default {
  testMatch: ["**/*.test.{js,jsx}"],
  // Un DOM simulado: los tests corren en Node, no en un navegador
  testEnvironment: "jsdom",
  // Se ejecuta antes de cada fichero de test
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  // Jest no usa Vite: Babel traduce el JSX y los import
  transform: {
    "\\.m?jsx?$": [
      "babel-jest",
      {
        presets: [
          ["@babel/preset-env", { targets: { node: "current" } }],
          ["@babel/preset-react", { runtime: "automatic" }],
        ],
        plugins: ["./jest.import-meta.cjs"],
      },
    ],
  },
  // React Router 8 y sus dependencias solo se publican como módulos ES: hay que traducirlos
  transformIgnorePatterns: ["/node_modules/(?!(react-router|@remix-run|cookie-es)/)"],
  // Los CSS no aportan nada al test: se sustituyen por un objeto vacío
  moduleNameMapper: { "\\.css$": "<rootDir>/jest.css.js" },
  collectCoverageFrom: ["src/**/*.{js,jsx}", "!src/main.jsx"],
};
