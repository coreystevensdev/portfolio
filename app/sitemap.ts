import type { MetadataRoute } from 'next';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {return ['/','/work/','/about/','/contact/'].map(path=>({url:'https://coreystevens.dev'+path}));}
