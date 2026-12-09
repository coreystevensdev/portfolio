import type { Metadata } from 'next';
export const metadata: Metadata={title:'Contact | Corey Stevens',description:'Contact Corey Stevens and download his resume.'};
const github='https://github.com/coreystevensdev';
export default function Contact(){return <section id="contact" className="section contact"><h1>Get in touch<span>.</span></h1><p>Seeking entry-level software engineering, backend, full-stack and AI application engineering opportunities.</p><p className="contact-email"><a href="mailto:cstevens3446@gmail.com">cstevens3446@gmail.com</a></p><div className="actions"><a href="/resume.pdf" download>Resume (PDF)</a><a href="https://www.linkedin.com/in/coreystevensdev/">LinkedIn</a><a href={github}>GitHub</a></div></section>;}
