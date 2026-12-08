import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { metadataBase: new URL('https://coreystevens.dev'), title: 'Corey Stevens | Software Engineer', description: 'Full-stack applications, backend APIs and evaluated AI systems. Explore engineering projects by Corey Stevens.', openGraph: {title:'Corey Stevens | Software Engineer',description:'Selected software engineering projects and technical case studies.',type:'website',images:[{url:'/projects/tellsight.webp',alt:'Tellsight engineering project dashboard'}]}, twitter:{card:'summary_large_image',images:['/projects/tellsight.webp']} };
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>;}
