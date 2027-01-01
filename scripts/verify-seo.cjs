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
const { CONSULTATIONS } = require("../lib/consultations.ts");
const { getPublishableTreatmentContent } = require("../lib/treatment-content.ts");
const insights = require("../lib/insights.ts");
const { POLICIES_APPROVED_ON, POLICY_LINKS } = require("../lib/policies.ts");

const policyPaths = POLICY_LINKS.map(({ href }) => href);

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
    "/insights",
    ...insights.getInsightRouteParams().map(({ slug }) => `/insights/${slug}`),
    "/contact",
    "/faq",
    "/our-clinic",
    "/treatments",
    ...(POLICIES_APPROVED_ON ? policyPaths : []),
    ...treatments.TREATMENT_CATEGORIES.map(c => c.href),
    ...treatments.ALL_TREATMENTS.map(t => t.href),
];

// Draft policies can be read on the live site, but must stay out of search.
const noindex = POLICIES_APPROVED_ON ? [] : policyPaths;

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

    if (status === 200 && indexable.includes(route)) {
        assert.doesNotMatch(response.headers.get("x-robots-tag") || "", /noindex|\bnone\b/i, route);
    }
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
            if (shouldIndex) {
                for (const tag of html.match(/<meta\b[^>]*>/gi) || []) {
                    if (/^(robots|googlebot|bingbot)$/i.test(getAttribute(tag, "name") || "")) {
                        assert.doesNotMatch(getAttribute(tag, "content") || "", /noindex|\bnone\b/i, route);
                    }
                }
            }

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

            // Medical advertising rules bar claims such as "best" or "No.1".
            const claims = [
                html.match(/<title>(.*?)<\/title>/i)?.[1],
                getMeta(html, "name", "description"),
                html.match(/<h1\b[^>]*>([\s\S]+?)<\/h1>/i)?.[1],
            ].join(" ");
            assert.doesNotMatch(claims, /\b(best|no\.? ?1|number one|leading|top)\b/i, "Superlative claim on " + route);

            console.log(
                `[PASS] ${shouldIndex ? "INDEX" : "NOINDEX"} ${route}`
            );
        }
    }

    const introductions = new Set();
    const titles = treatments.ALL_TREATMENTS.map(({ href, id }) => {
        const guide = getPublishableTreatmentContent(id);
        const introduction = guide?.overview ?? CONSULTATIONS[id]?.introduction;
        const question = guide?.faqs?.[0]?.question ?? CONSULTATIONS[id]?.question;
        const markup = htmlByRoute.get(href).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
        const text = markup.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&")
            .replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ");
        assert.ok(introduction && text.includes(introduction), "Missing overview on " + href);
        assert.ok(question && text.includes(question), "Missing question on " + href);
        assert.ok(!introductions.has(introduction), "Repeated overview on " + href);
        introductions.add(introduction);
        const title = htmlByRoute.get(href).match(/<title>(.*?)<\/title>/i)?.[1];
        assert.ok(title, "Missing treatment title on " + href);
        return title;
    });
    assert.equal(new Set(titles).size, titles.length, "Duplicate treatment titles");

    const retired = await fetch(server + "/insights/exploring-the-elysea-treatment-collection", {
        redirect: "manual",
        signal: AbortSignal.timeout(15000),
    });
    assert.equal(retired.status, 308);
    assert.equal(new URL(retired.headers.get("location"), server).pathname, "/treatments");
    await retired.arrayBuffer();

    for (const guide of insights.getPublishedInsights()) {
        const path = `/insights/${guide.slug}`;
        const html = htmlByRoute.get(path);
        const article = getSchemas(html).find(schema => schema["@type"] === "Article");
        assert.equal(article?.mainEntityOfPage, canonicalUrl(path));
        assert.equal(article?.headline, guide.title);
        assert.ok(htmlByRoute.get("/insights").includes(`href="${path}"`));
        for (const section of guide.sections) {
            assert.ok(html.includes(section.heading), "Missing guide section on " + path);
        }
    }

    // Follow ordinary rendered links from home, independently of the sitemap.
    const reachable = new Set(["/"]);
    for (const path of reachable) {
        for (const match of htmlByRoute.get(path).matchAll(/<a\b[^>]*\shref="(\/[^"]*)"/gi)) {
            const target = new URL(match[1], origin).pathname;
            if (htmlByRoute.has(target)) reachable.add(target);
        }
    }
    for (const path of indexable) {
        assert.ok(reachable.has(path), "No crawlable link from home to " + path);
    }
    console.log("[PASS] Patient guides, retired URL and internal navigation");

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

    for (const bot of ["Googlebot", "OAI-SearchBot", "Bingbot"]) {
        for (const path of indexable) {
            const response = await fetch(server + path, {
                headers: { "User-Agent": bot },
                redirect: "manual",
                signal: AbortSignal.timeout(15000),
            });
            const label = bot + " " + path;
            assert.equal(response.status, 200, label);
            assert.doesNotMatch(response.headers.get("x-robots-tag") || "", /noindex|none/i, label);
            const body = (await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
            assert.equal(normalizePageUrl(getCanonical(body)), canonicalUrl(path), label);
            assert.doesNotMatch(getMeta(body, "name", "robots") || "", /noindex|none/i, label);
            assert.match(body, /<h1\b[^>]*>[\s\S]+?<\/h1>/i, label);
        }
        console.log("[PASS] Rendered pages for " + bot);
    }

    const homepageSchemas = getSchemas(htmlByRoute.get("/"));

    assert.ok(
        homepageSchemas.some(schema =>
            schema["@graph"]?.some(
                item => item["@type"] === "MedicalClinic"
            )
        )
    );

    const clinic = homepageSchemas.flatMap(schema => schema["@graph"] || [])
        .find(item => item["@type"] === "MedicalClinic");
    assert.equal(clinic.address.addressLocality, "Bharuch");
    assert.equal(clinic.geo["@type"], "GeoCoordinates");
    assert.ok(Number.isFinite(clinic.geo.latitude) && Number.isFinite(clinic.geo.longitude));
    assert.ok(clinic.hasMap.startsWith("https://"));
    console.log("[PASS] MedicalClinic structured data");

    for (const [route, phrase] of [
        ["/", "Skin & Hair Clinic in Bharuch"],
        ["/treatments/skin-concern", "Skin Clinic in Bharuch"],
        ["/treatments/hair", "Hair Clinic in Bharuch"],
    ]) {
        const html = htmlByRoute.get(route);
        const title = html.match(/<title>(.*?)<\/title>/i)?.[1].replaceAll("&amp;", "&");
        assert.ok(title?.includes(phrase), "Unexpected title on " + route);
        if (route !== "/") assert.ok(html.includes('href="/contact#travel"'));
    }
    const contact = htmlByRoute.get("/contact");
    assert.ok(contact.includes('id="travel"'));
    const routes = [...contact.matchAll(/href="(https:\/\/www.google.com\/maps\/dir\/[^"]+)"/g)]
        .map(match => new URL(match[1].replaceAll("&amp;", "&")).searchParams);
    for (const city of ["Ankleshwar", "Surat", "Vadodara", "Anand", "Nadiad", "Ahmedabad", "Mumbai"]) {
        assert.ok(routes.some(params => params.get("origin")?.startsWith(city + ",") &&
            params.get("destination") === clinic.geo.latitude + "," + clinic.geo.longitude),
            "Missing directions from " + city);
    }
    console.log("[PASS] Skin and hair titles and seven routes to Bharuch");

    const aboutSchemas = getSchemas(
        htmlByRoute.get("/about")
    );

    assert.ok(
        aboutSchemas.some(
            schema => schema["@type"] === "Person"
        )
    );

    console.log("[PASS] Doctor structured data");

    for (const path of policyPaths) {
        const html = htmlByRoute.get(path);
        assert.doesNotMatch(html, /\[Clinic: /, "Unfilled gap on " + path);
        assert.equal(html.includes("Draft under review"), !POLICIES_APPROVED_ON, "Wrong draft label on " + path);
    }
    console.log("[PASS] Policies have no unfilled gaps and the right status");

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
