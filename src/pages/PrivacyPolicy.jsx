import StaticPage from './StaticPage.jsx'
import { SITE } from '../data/siteConfig.js'

const sections = [
  { heading: 'What We Collect', body: 'This is a portfolio demo — no backend or database is connected. Your cart and wishlist are stored only in your own browser\u2019s Local Storage and never leave your device.' },
  { heading: 'Checkout Information', body: 'Any name, address or phone number entered at checkout on this demo is not transmitted, stored, or shared anywhere. It exists only in the page\u2019s memory for the duration of your visit.' },
  { heading: 'Cookies', body: 'We don\u2019t use tracking cookies or third-party analytics on this build.' },
  { heading: 'Contact', body: `For any privacy questions about a real deployment of this storefront, reach out at ${SITE.email}.` },
]

export default function PrivacyPolicy() {
  return (
    <StaticPage
      eyebrow="Legal"
      title="Privacy Policy"
      intro="Last updated July 2026."
      sections={sections}
    />
  )
}
