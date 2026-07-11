import { Link } from 'react-router-dom'
import { SITE } from '../data/siteConfig.js'

const columns = [
  {
    title: 'Shop',
    links: [
      { label: 'All Sarees', to: '/shop' },
      { label: 'Bridal Collection', to: '/shop?category=Bridal' },
      { label: 'New Arrivals', to: '/shop' },
      { label: 'Categories', to: '/categories' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'FAQ', to: '/faq' },
    ],
  },
  {
    title: 'Policies',
    links: [
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Terms & Conditions', to: '/terms' },
      { label: 'Return Policy', to: '/return-policy' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-warmblack text-ivory pt-20 pb-8">
      <div className="container-luxe grid grid-cols-2 md:grid-cols-5 gap-10">
        <div className="col-span-2">
          <h3 className="font-display italic text-3xl mb-3">{SITE.name}</h3>
          <p className="text-ivory/60 font-body text-sm max-w-xs leading-relaxed">
            {SITE.description}
          </p>
          <div className="flex items-center gap-4 mt-6">
            <a href={SITE.social.instagram} aria-label="Instagram" className="text-ivory/70 hover:text-gold transition-colors">IG</a>
            <a href={SITE.social.facebook} aria-label="Facebook" className="text-ivory/70 hover:text-gold transition-colors">FB</a>
            <a href={SITE.social.pinterest} aria-label="Pinterest" className="text-ivory/70 hover:text-gold transition-colors">PIN</a>
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <p className="eyebrow text-gold-light mb-4">{col.title}</p>
            <ul className="flex flex-col gap-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-ivory/70 hover:text-gold text-sm font-body transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container-luxe mt-16 pt-6 border-t border-ivory/10 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-ivory/40 text-xs font-body">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </p>
        <p className="text-ivory/40 text-xs font-body">
          {SITE.email} · {SITE.phone}
        </p>
      </div>
    </footer>
  )
}
