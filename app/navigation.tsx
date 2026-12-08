'use client';
import {usePathname} from 'next/navigation';
export default function Navigation(){const path=usePathname().replace(/\/$/,'')||'/';return <nav aria-label="Main navigation">{[['/','Home'],['/work/','Work'],['/about/','About'],['/contact/','Contact']].map(([href,label])=><a key={href} href={href} aria-current={path===(href.replace(/\/$/,'')||'/')?'page':undefined}>{label}</a>)}<a href="/resume.pdf" download>Résumé</a></nav>}
