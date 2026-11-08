export default function robots() {
  const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bdigitizing.com';
  const baseUrl = rawUrl.replace(/\/+$/, '');
  
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin-portal/',
          '/admin/',
          '/client-portal/',
          '/client/',
          '/api/',
          '/secure-admin-login/',
          '/worker/',
          '/worker-login/',
          '/worker-portal/',
          '/worker-register/',
          '/auth/',
          '/reset-password/',
          '/pdf-viewer/'
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
