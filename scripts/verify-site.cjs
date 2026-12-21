const fs = require("node:fs");
const ts = require("typescript");

require.extensions[".ts"] = (module, file) => {
    const result = ts.transpileModule(
        fs.readFileSync(file, "utf8"),
        {
            compilerOptions: {
                module: ts.ModuleKind.CommonJS,
                target: ts.ScriptTarget.ES2020,
            },
        }
    );

    module._compile(result.outputText, file);
};

const treatments = require("../lib/treatments.ts");
const insights = require("../lib/insights.ts");

const base = new URL(
    process.env.TEST_BASE_URL || "http://localhost:3000"
);

const protectedMode = !process.argv.includes("--indexable");

const validRoutes = [
    "/",
    "/about",
    "/contact",
    "/faq",
    "/our-clinic",
    "/treatments",
    "/insights",
    ...treatments.TREATMENT_CATEGORIES.map(
        category => category.href
    ),
    ...treatments.ALL_TREATMENTS.map(
        treatment => treatment.href
    ),
    ...insights.getInsightRouteParams().map(
        article => `/insights/${article.slug}`
    ),
];

const invalidRoutes = [
    "/treatments/invalid-category",
    "/treatments/laser/invalid-service",
    "/treatments/laser/hydra-facial",
    "/treatments/invalid-category/invalid-service",
    "/insights/invalid-article",
    "/insights/understanding-skin-care-options",
];

const originalAssets = [
    "/images/brand/elysea-emblem.png",
    "/images/doctor/dr-vrujal-mistry.jpg",
    "/images/clinic/elysea-reception-wide.jpg",
    "/images/clinic/elysea-reception-portrait.jpg",
    "/images/clinic/elysea-logo-wall.jpg",
];

const links = new Map();
const images = new Map();

let passed = 0;
let failed = 0;

function pass(message) {
    passed++;
    console.log("[PASS] " + message);
}

function fail(message) {
    failed++;
    console.error("[FAIL] " + message);
}

function decodeHtml(value) {
    return value
        .replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"')
        .replace(/&#x27;|&#39;/gi, "'");
}

function getAttribute(tag, name) {
    const pattern = new RegExp(
        "\\s" + name + '\\s*=\\s*(?:"([^"]*)"|\\x27([^\\x27]*)\\x27)',
        "i"
    );

    const match = tag.match(pattern);

    return match
        ? decodeHtml(match[1] ?? match[2] ?? "")
        : undefined;
}

function collectReference(map, raw, route) {
    if (!raw || raw.startsWith("#")) return;

    try {
        const url = new URL(raw, new URL(route, base));

        if (
            !["http:", "https:"].includes(url.protocol) ||
            url.origin !== base.origin
        ) {
            return;
        }

        url.hash = "";

        const key = url.pathname + url.search;

        if (!map.has(key)) {
            map.set(key, new Set());
        }

        map.get(key).add(route);
    } catch {
        fail(`Invalid URL on ${route}: ${raw}`);
    }
}

async function request(path, redirect = "manual") {
    return fetch(new URL(path, base), {
        redirect,
        signal: AbortSignal.timeout(30000),
    });
}

async function checkPage(route) {
    try {
        const response = await request(route);
        const html = await response.text();

        if (response.status !== 200) {
            fail(`${response.status} ${route}`);
            return;
        }

        if (!response.headers.get("content-type")?.includes("text/html")) {
            fail(`Invalid content type: ${route}`);
            return;
        }

        if (!/<h1(?:\s|>)/i.test(html)) {
            fail(`Missing H1: ${route}`);
        }

        if (!/<main(?:\s|>)/i.test(html)) {
            fail(`Missing main landmark: ${route}`);
        }

        if (!html.includes('href="/contact#appointment"')) {
            fail(`Missing appointment link: ${route}`);
        }
        if (route === "/contact" && !html.includes('id="appointment"')) {
            fail("Missing appointment section on Contact");
        }

        if (protectedMode) {
            const meta = html.match(/<meta\b[^>]*>/gi) || [];

            const robots = meta.find(
                tag => getAttribute(tag, "name") === "robots"
            );

            const directives = (
                getAttribute(robots || "", "content") || ""
            ).toLowerCase().split(",").map(value => value.trim());

            if (!directives.includes("noindex")) {
                fail(`Missing noindex protection: ${route}`);
            }
        }

        for (const anchor of html.match(/<a\b[^>]*>/gi) || []) {
            collectReference(
                links,
                getAttribute(anchor, "href"),
                route
            );
        }

        for (const image of html.match(/<img\b[^>]*>/gi) || []) {
            collectReference(
                images,
                getAttribute(image, "src"),
                route
            );

            if (getAttribute(image, "alt") === undefined) {
                fail(`Missing image alt attribute: ${route}`);
            }
        }

        pass(`200 ${route}`);

    } catch (error) {
        fail(`${route}: ${error.message}`);
    }
}

async function checkInvalidRoute(route) {
    try {
        const response = await request(route);
        await response.arrayBuffer();

        if (response.status === 404) {
            pass(`404 ${route}`);
        } else {
            fail(`Expected 404, received ${response.status}: ${route}`);
        }
    } catch (error) {
        fail(`${route}: ${error.message}`);
    }
}

async function checkResource(path, expectedImage = false) {
    try {
        const response = await request(path, "follow");

        const type = response.headers.get("content-type") || "";
        await response.arrayBuffer();

        if (!response.ok) {
            fail(`${response.status} resource ${path}`);
            return;
        }

        if (expectedImage && !type.startsWith("image/")) {
            fail(`Invalid image response: ${path}`);
            return;
        }

        pass(`Resource ${path}`);

    } catch (error) {
        fail(`${path}: ${error.message}`);
    }
}

async function checkSeoEndpoints() {
    try {
        const robots = await request("/robots.txt");
        const robotsText = await robots.text();

        if (
            robots.status === 200 &&
            robotsText.includes("Allow: /")
        ) {
            pass("robots.txt available");
        } else {
            fail("Invalid robots.txt response");
        }

        const sitemap = await request("/sitemap.xml");
        const sitemapText = await sitemap.text();

        if (
            sitemap.status === 200 &&
            sitemapText.includes("<urlset")
        ) {
            pass("sitemap.xml available");
        } else {
            fail("Invalid sitemap.xml response");
        }

        if (protectedMode) {
            if (!/<loc>/i.test(sitemapText)) {
                pass("Protected sitemap is empty");
            } else {
                fail("Protected sitemap contains indexable URLs");
            }
        }
    } catch (error) {
        fail("SEO endpoints: " + error.message);
    }
}

async function main() {
    console.log("\n========== ELYSEA WEBSITE REGRESSION ==========");
    console.log("Server:", base.origin);
    console.log("Protected mode:", protectedMode);

    console.log("\n--- PUBLIC PAGES ---");

    for (const route of validRoutes) {
        await checkPage(route);
    }

    console.log("\n--- INVALID AND DRAFT ROUTES ---");

    for (const route of invalidRoutes) {
        await checkInvalidRoute(route);
    }

    console.log("\n--- INTERNAL LINKS ---");

    const knownRoutes = new Set(validRoutes);

    for (const [path] of links) {
        if (!knownRoutes.has(path)) {
            await checkResource(path);
        }
    }

    console.log("\n--- IMAGE ASSETS ---");

    const allImages = new Set([
        ...originalAssets,
        ...images.keys(),
    ]);

    for (const path of allImages) {
        await checkResource(path, true);
    }

    console.log("\n--- SEO ENDPOINTS ---");

    await checkSeoEndpoints();

    console.log("\n========== REGRESSION SUMMARY ==========");
    console.log("Public routes:", validRoutes.length);
    console.log("Invalid routes:", invalidRoutes.length);
    console.log("Unique internal link targets:", links.size);
    console.log("Unique image requests:", allImages.size);
    console.log("Passed checks:", passed);
    console.log("Failed checks:", failed);

    if (failed > 0) {
        process.exitCode = 1;
        console.error("[FAIL] Release validation requires corrections.");
    } else {
        console.log("[SUCCESS] All website regression checks passed.");
    }
}

main().catch(error => {
    console.error("[FATAL]", error);
    process.exitCode = 1;
});
