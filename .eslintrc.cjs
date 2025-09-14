module.exports = {
  root: true,
  env: { node: true, es2021: true, jest: true },
  parser: "@typescript-eslint/parser",
  parserOptions: { project: false, sourceType: "module" },
  plugins: ["@typescript-eslint"],
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "prettier",
  ],
  rules: {
    "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
    "no-console": "off",
  },
};


