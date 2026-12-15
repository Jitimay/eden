export function siteOrigin() {
  const deploymentHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  return process.env.SITE_URL || (deploymentHost ? 'https://'+deploymentHost : 'http://localhost:3000');
}
