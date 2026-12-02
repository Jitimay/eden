import type { NextConfig } from 'next';

const config: NextConfig = {
  agentRules: false,
  devIndicators: false,
  async redirects() {
    return [{source:'/',destination:'/fr',permanent:false}];
  }
};
export default config;
