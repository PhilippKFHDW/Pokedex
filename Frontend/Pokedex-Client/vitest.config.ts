import { defineConfig } from 'vitest/config'

export default defineConfig({
    test: {
        globals: true,
        environment: "jsdom",
        setupFiles: ["./src/tests/setupTests.ts"],
        coverage: {
            provider: "v8",
            reporter: ["text", "html", "lcov"],
            reportsDirectory: "./coverage",
            exclude: [
                "node_modules/",
                "dist/",
                "src/main.tsx",
                "src/vite-env.d.ts"
            ]
        }
    }
});