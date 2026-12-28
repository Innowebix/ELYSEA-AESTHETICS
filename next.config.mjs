/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
    async redirects() {
        return [{
            source: "/insights/exploring-the-elysea-treatment-collection",
            destination: "/treatments",
            permanent: true,
        }];
    },
};

export default nextConfig;
