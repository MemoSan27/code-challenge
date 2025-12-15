import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import css from "@eslint/css";
import { defineConfig } from "eslint/config";
import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({
	baseDirectory: process.cwd(),
});

export default defineConfig([
	{
		files: ["**/*.{js,ts,jsx,tsx}"],
		plugins: { js },
		extends: ["js/recommended"],
	},
	{
		files: ["**/*.{js,ts,jsx,tsx}"],
		languageOptions: { globals: { ...globals.browser, ...globals.node } },
	},
	tseslint.configs.recommended,
	{
		files: ["**/*.css"],
		plugins: { css },
		language: "css/css",
		extends: ["css/recommended"],
	},
	{
		files: ["**/*.{js,ts,jsx,tsx}"],
		rules: {
			"no-console": "warn",
			"@typescript-eslint/no-explicit-any": "off",
		},
	},
	...compat.extends("next/core-web-vitals").map((config) => ({
		files: ["apps/**/*.{ts,tsx}", "packages/ui/**/*.{ts,tsx}"],
		...config,
	})),
]);
