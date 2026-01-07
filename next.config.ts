import { hostname } from "os";

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.ufs.sh",
      },
      {
        protocol: "https",
        hostname: "ufs.sh",
      },
      { hostname: "we2plp04mq.ufs.sh", protocol: "https" },
    ],
  },
};

module.exports = nextConfig;
