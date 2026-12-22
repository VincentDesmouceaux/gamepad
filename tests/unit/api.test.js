import { describe, it, expect, vi } from "vitest";
import { API_URL } from "../../src/config/api.js";

describe("GamePad API configuration", () => {
    it("uses a valid HTTP or HTTPS URL", () => {
        const url = new URL(API_URL);

        expect(["http:", "https:"]).toContain(url.protocol);
    });

    it("does not embed credentials", () => {
        const url = new URL(API_URL);

        expect(url.username).toBe("");
        expect(url.password).toBe("");
    });

    it("does not reference the retired backend", () => {
        expect(API_URL).not.toContain("code.run");
    });

    it("provides a configurable API endpoint", async () => {
        vi.stubEnv("VITE_API_URL", "https://example.com");
        vi.resetModules();

        try {
            const config = await import("../../src/config/api.js");
            expect(config.API_URL).toBe("https://example.com");
        } finally {
            vi.unstubAllEnvs();
            vi.resetModules();
        }
    });
});
