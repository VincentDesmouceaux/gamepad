import { test, expect } from "@playwright/test";

test("GamePad loads and renders the React application", async ({ page }) => {
    const errors = [];

    page.on("pageerror", error => {
        errors.push(error.message);
    });

    await page.route("**/games?*", route =>
        route.fulfill({
            status: 200,
            contentType: "application/json",
            body: JSON.stringify({
                count: 0,
                next: null,
                previous: null,
                results: []
            })
        })
    );

    const response = await page.goto("/");

    expect(response.status()).toBe(200);

    await expect(page).toHaveTitle(/GamePad/i);

    await expect(page.locator("#root")).not.toBeEmpty();

    expect(errors).toEqual([]);
});

test("@production API returns a catalogue", async ({ request }) => {
    const response = await request.get(
        "https://gamepad-backend-dmdy.onrender.com/games?search=zelda&ordering=rating",
        { timeout: 120000 }
    );

    expect(response.ok()).toBeTruthy();

    const data = await response.json();

    expect(Array.isArray(data.results)).toBeTruthy();
    expect(data.results.length).toBeGreaterThan(0);
});

test("@production API returns a game detail", async ({ request }) => {
    const response = await request.get(
        "https://gamepad-backend-dmdy.onrender.com/gamedetails/3498",
        { timeout: 120000 }
    );

    expect(response.ok()).toBeTruthy();

    const data = await response.json();

    expect(data.id).toBe(3498);
});
