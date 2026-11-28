import { SiGithub, SiX, SiInstagram } from 'react-icons/si'
import { FaLinkedinIn } from 'react-icons/fa'

const SOCIALS = [
  {
    label: 'GitHub',
    href: 'https://github.com/Faidat-20',
    icon: SiGithub,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/faidat-egberinde-03a8b8420/',
    icon: FaLinkedinIn,
  },
  {
    label: 'X',
    href: 'https://x.com/faidatbuilds',
    icon: SiX,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/faidatbuilds/',
    icon: SiInstagram,
  },
]

export default function SocialLinks() {
  return (
    <ul aria-label="Social profiles" className="flex flex-wrap gap-2">
      {SOCIALS.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} profile (opens in a new tab)`}
            title={label}
            className="inline-flex size-11 items-center justify-center rounded-full border border-[#9A8C98]/60 text-[#22223B] transition-colors hover:border-[#22223B] hover:bg-[#C9ADA7]/40"
          >
            <Icon size={18} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}