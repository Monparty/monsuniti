/** @type {import('next').NextConfig} */
const nextConfig = {
    // Pages live at /en and /th, so send the bare domain to English.
    async redirects() {
        return [{ source: "/", destination: "/en", permanent: false }];
    },
};

export default nextConfig;
