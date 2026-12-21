const fs = require("node:fs");
const ts = require("typescript");
const assert = require("node:assert/strict");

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
const { getPublishableTreatmentContent } = require("../lib/treatment-content.ts");
const insights = require("../lib/insights.ts");

if (!process.argv[2]) {
    throw new Error(
        "Usage: node scripts/verify-seo.cjs https://your-domain"
    );
}

const origin = new URL(process.argv[2]).origin;
const server = process.env.TEST_BASE_URL || "http://localhost:3000";

const indexable = [
    "/",
    "/about",
    "/contact",
    "/faq",
    "/our-clinic",
    "/treatments",
    ...treatments.TREATMENT_CATEGORIES.map(c => c.href),
    ...treatments.ALL_TREATMENTS
        .filter(t => getPublishableTreatmentContent(t.id))
        .map(t => t.href),
];

const noindex = [
    ...treatments.ALL_TREATMENTS
        .filter(t => !getPublishableTreatmentContent(t.id))
        .map(t => t.href),
    "/insights",
    ...insights.getInsightRouteParams().map(
        a => `/insights/${a.slug}`
    ),
];

const invalid = [
    "/treatments/invalid-category",
    "/treatments/laser/invalid-service",
    "/treatments/laser/hydra-facial",
    "/treatments/invalid-category/invalid-service",
    "/insights/invalid-article",
    "/insights/understanding-skin-care-options",
];

function normalizePageUrl(value) {
    return value === origin ? origin + "/" : value;
}

function canonicalUrl(route) {
    return new URL(route, origin).href;
}

function getAttribute(tag, name) {
    if (!tag) return undefined;

    const pattern = new RegExp(
        "\\b" + name + '="([^"]*)"',
        "i"
    );

    return tag.match(pattern)?.[1];
}

function getMeta(html, key, value) {
    const tags = html.match(/<meta\b[^>]*>/gi) || [];

    const tag = tags.find(
        item => getAttribute(item, key) === value
    );

    return getAttribute(tag, "content");
}

function getCanonical(html) {
    const links = html.match(/<link\b[^>]*>/gi) || [];

    const tag = links.find(
        item => getAttribute(item, "rel") === "canonical"
    );

    return getAttribute(tag, "href");
}

function getSchemas(html) {
    return Array.from(
        html.matchAll(
            /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi
        ),
        match => JSON.parse(match[1])
    );
}

async function request(route, status = 200) {
    const response = await fetch(server + route, {
        redirect: "manual",
        signal: AbortSignal.timeout(15000),
    });

    assert.equal(
        response.status,
        status,
        `Unexpected status for ${route}`
    );

    return response.text();
}

async function main() {
    const htmlByRoute = new Map();

    for (const [routes, shouldIndex] of [
        [indexable, true],
        [noindex, false],
    ]) {
        for (const route of routes) {
            const html = await request(route);
            htmlByRoute.set(route, html);

            const canonical = canonicalUrl(route);
            const robots = getMeta(html, "name", "robots");

            assert.equal(
                normalizePageUrl(getCanonical(html)),
                canonical,
                `Incorrect canonical: ${route}`
            );

            assert.ok(robots, `Missing robots metadata: ${route}`);

            const directives = robots
                .toLowerCase()
                .split(",")
                .map(value => value.trim());

            assert.equal(
                directives.includes("noindex"),
                !shouldIndex,
                `Incorrect indexing directive: ${route}`
            );

            assert.equal(
                normalizePageUrl(getMeta(html, "property", "og:url")),
                canonical,
                `Incorrect Open Graph URL: ${route}`
            );

            assert.ok(
                getMeta(html, "name", "description"),
                `Missing description: ${route}`
            );

            assert.ok(
                getMeta(html, "property", "og:image"),
                `Missing social image: ${route}`
            );

            assert.ok(
                getMeta(html, "name", "twitter:card"),
                `Missing Twitter card: ${route}`
            );

            console.log(
                `[PASS] ${shouldIndex ? "INDEX" : "NOINDEX"} ${route}`
            );
        }
    }

    const sitemap = await request("/sitemap.xml");

    const sitemapUrls = Array.from(
        sitemap.matchAll(/<loc>([^<]+)<\/loc>/g),
        match => match[1]
    );

    assert.equal(sitemapUrls.length, indexable.length);

    assert.deepEqual(
        [...sitemapUrls].sort(),
        indexable.map(canonicalUrl).sort()
    );

    console.log(
        `[PASS] Sitemap contains ${sitemapUrls.length} correct URLs`
    );

    const robots = await request("/robots.txt");

    assert.ok(robots.includes("Allow: /"));
    assert.ok(
        robots.includes(
            `Sitemap: ${origin}/sitemap.xml`
        )
    );

    console.log("[PASS] robots.txt");

    const homepageSchemas = getSchemas(htmlByRoute.get("/"));

    assert.ok(
        homepageSchemas.some(schema =>
            schema["@graph"]?.some(
                item => item["@type"] === "MedicalClinic"
            )
        )
    );

    console.log("[PASS] MedicalClinic structured data");

    const aboutSchemas = getSchemas(
        htmlByRoute.get("/about")
    );

    assert.ok(
        aboutSchemas.some(
            schema => schema["@type"] === "Person"
        )
    );

    console.log("[PASS] Doctor structured data");

    const nestedRoutes = [
        ...treatments.TREATMENT_CATEGORIES.map(c => c.href),
        ...treatments.ALL_TREATMENTS.map(t => t.href),
        ...insights.getInsightRouteParams().map(
            a => `/insights/${a.slug}`
        ),
    ];

    for (const route of nestedRoutes) {
        const schemas = getSchemas(htmlByRoute.get(route));

        const breadcrumb = schemas.find(
            schema => schema["@type"] === "BreadcrumbList"
        );

        assert.ok(
            breadcrumb,
            `Missing breadcrumb schema: ${route}`
        );

        assert.equal(
            breadcrumb.itemListElement.at(-1).item,
            canonicalUrl(route)
        );
    }

    console.log("[PASS] All dynamic breadcrumb schemas");

    for (const route of invalid) {
        await request(route, 404);
        console.log(`[PASS] 404 ${route}`);
    }

    await request(
        "/images/clinic/elysea-reception-wide.jpg"
    );

    console.log("[PASS] Social sharing image available");

    console.log("\n========== SEO AUDIT SUMMARY ==========");
    console.log("Indexable pages:", indexable.length);
    console.log("Noindex pages:", noindex.length);
    console.log("Sitemap URLs:", sitemapUrls.length);
    console.log("Invalid routes:", invalid.length);
    console.log("Breadcrumb schemas:", nestedRoutes.length);
    console.log("[SUCCESS] All SEO assertions passed.");
}

main().catch(error => {
    console.error("[FAIL]", error);
    process.exitCode = 1;
});
