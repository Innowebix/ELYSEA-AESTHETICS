/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
    poweredByHeader: false,
    async headers() {
        return [{
            source: "/:path*",
            headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
                { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
            ],
        }];
    },
    async redirects() {
        return [{
            source: "/insights/exploring-the-elysea-treatment-collection",
            destination: "/treatments",
            permanent: true,
        }];
    },
};

export default nextConfig;
