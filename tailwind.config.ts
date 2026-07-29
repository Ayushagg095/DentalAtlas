import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"], theme: { extend: { colors: { atlas: { blue: "#2563EB", navy: "#0F172A", sky: "#38BDF8" } } } }, plugins: [] } satisfies Config;
