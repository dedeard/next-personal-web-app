import { SITE_ALIAS, SITE_DESCRIPTION, SITE_HANDLE, SITE_NAME, SITE_TITLE, SITE_URL, SOCIALS } from '@/constants/common'
import { FEATURED_SKILLS } from '@/constants/skills'
import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from 'react-icons/fa'

const socialLinks = [
  { href: SOCIALS.IG, label: 'Instagram', Icon: FaInstagram, rel: 'me noopener' },
  { href: SOCIALS.GH, label: 'GitHub', Icon: FaGithub, rel: 'me noopener' },
  { href: SOCIALS.IN, label: 'Linkedin', Icon: FaLinkedin, rel: 'me noopener' },
  { href: SOCIALS.WA, label: 'WhatsApp', Icon: FaWhatsapp, rel: 'noopener' },
]

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: SITE_NAME,
    alternateName: [SITE_ALIAS, SITE_HANDLE, 'Dede'],
    url: SITE_URL,
    jobTitle: 'Full Stack Web Developer',
    description: SITE_DESCRIPTION,
    knowsAbout: FEATURED_SKILLS,
    sameAs: [SOCIALS.GH, SOCIALS.IN, SOCIALS.IG],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_TITLE,
    alternateName: [SITE_ALIAS, SITE_HANDLE],
    url: SITE_URL,
    publisher: {
      '@id': `${SITE_URL}/#person`,
    },
  },
]

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <div className="relative flex min-h-full w-full flex-col items-center justify-center">
        <div className="relative flex flex-col items-center justify-center py-3">
          <h1 className="relative">
            <span className="grid grid-cols-2">
              <span className="block text-center text-sm opacity-90">I AM</span>
            </span>{' '}
            <span className="z-10 block text-[calc(1.825rem+6.9vw)] font-bold leading-none">Dede Ard</span>{' '}
            <span className="grid grid-cols-2 justify-items-end">
              <span className="block"></span>
              <span className="block text-sm opacity-90">
                A FULL STACK
                <br /> WEB DEVELOPER
              </span>
            </span>
          </h1>
          <div className="mt-10 flex md:mt-12">
            {socialLinks.map(({ href, label, Icon, rel }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel={rel}
                className="cursor-target mx-2 block p-2 opacity-80 hover:opacity-95"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
