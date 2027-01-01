/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS regression runner uses the TypeScript require hook. */

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");

require.extensions[".ts"] = (module, filename) => {
    const source = fs.readFileSync(filename, "utf8");

    const compiled = ts.transpileModule(source, {
        compilerOptions: {
            module: ts.ModuleKind.CommonJS,
            target: ts.ScriptTarget.ES2022,
            esModuleInterop: true,
        },
        fileName: filename,
    });

    module._compile(compiled.outputText, filename);
};

const {
    CLINIC,
    HOURS,
    HOURS_GROUPS,
    HOURS_SUMMARY,
    SERVICE_CATEGORIES,
    createWhatsAppUrl,
    getClinicWeekday,
} = require(
    path.resolve("lib/clinic.ts")
);

let passed = 0;

function check(name, callback) {
    callback();
    passed += 1;
    console.log("[PASS] " + name);
}

check("Clinic identity preserved", () => {
    assert.equal(
        CLINIC.name,
        "Elysèa Aesthetic Clinic"
    );

    assert.equal(CLINIC.brandName, "ELYSÈA");
});

check("Telephone destination preserved", () => {
    assert.equal(CLINIC.phoneHref, "tel:+918141115873");
});

check("WhatsApp destination preserved", () => {
    assert.equal(CLINIC.whatsappNumber, "918141115873");
});

check("Email destination consistent", () => {
    assert.equal(
        CLINIC.emailHref,
        "mailto:" + CLINIC.email
    );
});

check("Full address preserved", () => {
    assert.equal(
        CLINIC.fullAddress,
        "FF-52, Sharnam Sky, beside Jhulelal Hospital, Zadeshwar Chowkdi, Ganesh Shrishti, Zadeshwar, Bharuch, Gujarat 392011, India"
    );
});

check("Coordinates and directions consistent", () => {
    const url = new URL(CLINIC.mapsDirectionsUrl);

    assert.equal(
        url.searchParams.get("destination"),
        CLINIC.coordinates.latitude + "," +
        CLINIC.coordinates.longitude
    );

    assert.ok(
        Math.abs(CLINIC.coordinates.latitude) <= 90
    );

    assert.ok(
        Math.abs(CLINIC.coordinates.longitude) <= 180
    );
});

check("Map pin is the clinic, not the centre of the embedded map", () => {
    assert.deepEqual(CLINIC.coordinates, { latitude: 21.7251636, longitude: 73.0392982 });
    assert.ok(!CLINIC.mapsEmbedUrl.includes(String(CLINIC.coordinates.longitude)));
});

check("Doctor identity preserved", () => {
    assert.equal(
        CLINIC.doctor.name,
        "Dr. Vrujal Mistry"
    );

    assert.equal(
        CLINIC.doctor.qualifications,
        "BHMS · PGDAM"
    );

    assert.equal(
        CLINIC.doctor.registrationNumber,
        "G-25110"
    );
});

check("Doctor experience consistent", () => {
    assert.equal(
        CLINIC.doctor.experience,
        CLINIC.doctor.experienceYears +
        "+ years of experience in the medical field"
    );
});

check("Exactly seven unique weekdays", () => {
    assert.equal(HOURS.length, 7);

    assert.deepEqual(
        HOURS.map(row => row.jsDay).sort((a, b) => a - b),
        [0, 1, 2, 3, 4, 5, 6]
    );
});

check("Monday to Saturday hours preserved", () => {
    for (const row of HOURS.filter(row => row.jsDay !== 0)) {
        assert.equal(row.opens, "10:00");
        assert.equal(row.closes, "19:00");
        assert.equal(row.time, "10:00 AM – 7:00 PM");
        assert.equal(row.closed, false);
    }
});

check("Sunday hours preserved", () => {
    const sunday = HOURS.find(row => row.jsDay === 0);

    assert.equal(sunday.opens, "10:00");
    assert.equal(sunday.closes, "14:00");
    assert.equal(sunday.time, "10:00 AM – 2:00 PM");
    assert.equal(sunday.closed, false);
});

check("Opening hours grouping", () => {
    assert.deepEqual(HOURS_GROUPS, [
        {
            label: "Monday – Saturday",
            time: "10:00 AM – 7:00 PM",
        },
        {
            label: "Sunday",
            time: "10:00 AM – 2:00 PM",
        },
    ]);

    assert.equal(HOURS_SUMMARY.split("; ").length, 7);
});

check("Clinic timezone boundary", () => {
    assert.equal(
        getClinicWeekday(
            new Date("2026-12-06T18:29:00Z")
        ),
        "Sunday"
    );

    assert.equal(
        getClinicWeekday(
            new Date("2026-12-06T18:30:00Z")
        ),
        "Monday"
    );
});

check("Default WhatsApp message preserved", () => {
    const url = new URL(createWhatsAppUrl());

    assert.equal(url.hostname, "wa.me");

    assert.equal(
        url.pathname,
        "/" + CLINIC.whatsappNumber
    );

    assert.equal(
        url.searchParams.get("text"),
        "Hello Elysèa Aesthetic Clinic, I would like to enquire about your services."
    );
});

check("Custom WhatsApp message encoding", () => {
    const message = "Skin & hair enquiry?";

    const url = new URL(
        createWhatsAppUrl(message)
    );

    assert.equal(
        url.searchParams.get("text"),
        message
    );
});

check("Review data integrity", () => {
    assert.ok(CLINIC.rating >= 1 && CLINIC.rating <= 5);

    assert.ok(
        Number.isInteger(CLINIC.googleReviewCount)
    );

    assert.ok(CLINIC.googleReviewCount >= 0);

    assert.match(CLINIC.reviewVerifiedOn, /^\d{4}-\d{2}-\d{2}$/);

    const { GOOGLE_REVIEWS } = require(path.resolve("lib/reviews.ts"));
    for (const review of GOOGLE_REVIEWS) {
        assert.ok(review.name.trim() && review.text.trim());
        assert.ok(review.stars >= 1 && review.stars <= 5);
        assert.match(review.copiedOn, /^\d{4}-\d{2}-\d{2}$/);
    }
});

check("Service catalogue preserved", () => {
    assert.equal(SERVICE_CATEGORIES.length, 6);

    assert.equal(
        SERVICE_CATEGORIES.reduce(
            (total, category) =>
                total + category.services.length,
            0
        ),
        34
    );
});


const { CLINIC_MEDIA } = require(
    path.resolve("lib/clinic-media.ts")
);

const { FAQS, MEDICAL_DISCLAIMER } = require(
    path.resolve("lib/clinic-content.ts")
);

check("Configured image assets exist", () => {
    const assets = Object.values(CLINIC_MEDIA);

    assert.equal(assets.length, 5);
    assert.equal(new Set(assets).size, assets.length);

    for (const asset of assets) {
        assert.ok(asset.startsWith("/images/"));

        const filename = path.resolve(
            "public",
            "." + asset
        );

        assert.ok(
            fs.statSync(filename).isFile(),
            "Missing clinic asset: " + asset
        );
    }
});

check("Shared FAQ content is complete", () => {
    assert.equal(FAQS.length, 14);

    assert.equal(
        new Set(FAQS.map(item => item.question)).size,
        FAQS.length
    );

    for (const item of FAQS) {
        assert.ok(item.question.trim().length > 0);
        assert.ok(item.answer.trim().length > 0);
    }

    assert.ok(
        FAQS.some(item =>
            item.answer.includes(CLINIC.doctor.name)
        )
    );

    assert.ok(
        FAQS.some(item =>
            item.answer === HOURS_SUMMARY
        )
    );
});

check("Shared medical disclaimer is complete", () => {
    assert.ok(
        MEDICAL_DISCLAIMER.description.includes(CLINIC.name)
    );

    assert.equal(
        MEDICAL_DISCLAIMER.paragraphs.length,
        2
    );

    for (const paragraph of MEDICAL_DISCLAIMER.paragraphs) {
        assert.ok(paragraph.trim().length > 0);
    }
});

// Test-only environment; this does not change application
// configuration or enable production indexing.

process.env.SITE_URL = "https://example.com";
process.env.SITE_INDEXING_ENABLED = "false";

const { getClinicSchema, getDoctorSchema } = require(
    path.resolve("lib/schema.ts")
);

const {
    SOCIAL_IMAGE,
    SITE_DESCRIPTION,
    SITE_INDEXING_ENABLED,
} = require(
    path.resolve("lib/seo.ts")
);

check("Structured clinic address and hours are consistent", () => {
    const schema = getClinicSchema();

    const clinic = schema["@graph"].find(
        item => item["@type"] === "MedicalClinic"
    );

    assert.ok(clinic);
    assert.equal(clinic.employee["@id"], getDoctorSchema()["@id"]);
    assert.equal(clinic.areaServed.name, CLINIC.city);
    assert.deepEqual(clinic.alternateName, CLINIC.alternateNames);
    assert.deepEqual(clinic.sameAs, CLINIC.profiles);
    assert.equal(clinic.hasOfferCatalog.itemListElement
        .reduce((total, item) => total + item.itemListElement.length, 0), 34);
    assert.equal(clinic.medicalSpecialty, undefined);

    assert.deepEqual(clinic.address, {
        "@type": "PostalAddress",
        streetAddress: CLINIC.streetAddress,
        addressLocality: CLINIC.city,
        addressRegion: CLINIC.region,
        postalCode: CLINIC.pinCode,
        addressCountry: CLINIC.country,
    });

    assert.equal(
        clinic.address.streetAddress +
        ", " + CLINIC.city +
        ", " + CLINIC.region +
        " " + CLINIC.pinCode +
        ", " + CLINIC.country,
        CLINIC.fullAddress
    );

    const expectedHours = HOURS
        .filter(row => !row.closed)
        .map(row => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "https://schema.org/" + row.label,
            opens: row.opens,
            closes: row.closes,
        }));

    assert.deepEqual(
        clinic.openingHoursSpecification,
        expectedHours
    );

    assert.equal(
        clinic.image,
        "https://example.com" + CLINIC_MEDIA.receptionWide
    );

    assert.equal(
        clinic.logo,
        "https://example.com" + CLINIC_MEDIA.brandEmblem
    );

    assert.equal(
        Object.hasOwn(clinic, "aggregateRating"),
        false
    );
});

check("SEO and doctor schema consume centralized data", () => {
    const doctor = getDoctorSchema();

    assert.ok(doctor);
    assert.equal(doctor.name, CLINIC.doctor.name);

    assert.equal(
        doctor.jobTitle,
        CLINIC.doctor.additionalDesignations
    );
    assert.equal(doctor["@type"], "Person");
    assert.equal(doctor.worksFor["@id"], "https://example.com/#clinic");
    assert.equal(doctor.identifier.value, CLINIC.doctor.registrationNumber);
    assert.deepEqual(doctor.hasCredential.map(item => item.name), ["BHMS", "PGDAM"]);
    assert.equal(doctor.medicalSpecialty, undefined);

    assert.equal(
        doctor.image,
        "https://example.com" + CLINIC_MEDIA.doctorPortrait
    );

    assert.equal(
        SOCIAL_IMAGE,
        CLINIC_MEDIA.receptionWide
    );

    assert.ok(
        SITE_DESCRIPTION.includes(CLINIC.cityRegion)
    );

    assert.equal(SITE_INDEXING_ENABLED, false);
});


check("Production defaults, explicit pause and preview protection", () => {
    const modulePath = require.resolve("../lib/seo.ts");
    const original = process.env;
    const cached = require.cache[modulePath];
    const origin = "https://www.elyseaaesthetics.in";
    function read(overrides) {
        process.env = { ...original, NODE_ENV: "production", VERCEL_ENV: "production" };
        delete process.env.SITE_URL;
        delete process.env.SITE_INDEXING_ENABLED;
        Object.assign(process.env, overrides);
        delete require.cache[modulePath];
        return require(modulePath);
    }
    try {
        const production = read({});
        assert.equal(production.SITE_URL, origin);
        assert.equal(production.SITE_INDEXING_ENABLED, true);
        assert.equal(read({ SITE_INDEXING_ENABLED: "false" }).SITE_INDEXING_ENABLED, false);
        assert.equal(read({ SITE_URL: "https://example.com" }).SITE_INDEXING_ENABLED, false);
        assert.equal(read({
            VERCEL_ENV: "preview", SITE_URL: origin, SITE_INDEXING_ENABLED: "true",
        }).SITE_INDEXING_ENABLED, false);
        assert.equal(read({ NODE_ENV: "development" }).SITE_INDEXING_ENABLED, false);
        assert.equal(read({ SITE_INDEXING_ENABLED: "" }).SITE_INDEXING_ENABLED, true);
        assert.equal(read({ SITE_INDEXING_ENABLED: " TRUE " }).SITE_INDEXING_ENABLED, true);
        assert.equal(read({ SITE_INDEXING_ENABLED: "False" }).SITE_INDEXING_ENABLED, false);
        assert.equal(read({ SITE_URL: "https://elyseaaesthetics.in" }).SITE_URL, origin);
        assert.equal(read({ SITE_URL: "https://elyseaaesthetics.in" }).SITE_INDEXING_ENABLED, true);
        assert.throws(() => read({ SITE_INDEXING_ENABLED: "yes" }), /true, false or empty/);
        assert.throws(() => read({ SITE_URL: origin + "/path" }), /HTTPS origin/);
    } finally {
        process.env = original;
        require.cache[modulePath] = cached;
    }
});

check("Treatment search understands everyday words and near spellings", () => {
    const { searchTreatments, ALL_TREATMENTS } = require(path.resolve("lib/treatments.ts"));
    const names = (query, category) => searchTreatments(query, category).map(item => item.name);

    assert.deepEqual(names("hairfall"), ["Hair Fall Diagnosis"]);
    assert.deepEqual(names("pimples"), ["Acne & Acne Scar Treatment"]);
    assert.deepEqual(names("skin tags"), ["Wart And Skin Tag Excision"]);
    assert.deepEqual(names("tatoo"), ["Tattoo Removal"]);
    assert.deepEqual(names("hair removal"), ["Laser Hair Reduction"]);
    assert.deepEqual(names("zzzz"), []);
    assert.deepEqual(names("pimples", "hair"), []);
    assert.equal(names("").length, ALL_TREATMENTS.length);
});

console.log("\n========== CLINIC DATA SUMMARY ==========");
console.log("Passed checks: " + passed);
console.log("[SUCCESS] All clinic integrity checks passed.");
