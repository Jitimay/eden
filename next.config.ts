import type { NextConfig } from 'next';

const config: NextConfig = {
  agentRules: false,
  devIndicators: false,
  poweredByHeader: false,
  images: {
    formats: ['image/avif','image/webp']
  },
  async redirects() {
    return [{source:'/',destination:'/fr',permanent:true}];
  },
  async headers() {
    return [
      {source:'/admin',headers:[{key:'X-Robots-Tag',value:'noindex, nofollow'}]},
      {source:'/admin/:path*',headers:[{key:'X-Robots-Tag',value:'noindex, nofollow'}]},
      {source:'/api/:path*',headers:[{key:'X-Robots-Tag',value:'noindex, nofollow'}]}
    ];
  }
};
export default config;