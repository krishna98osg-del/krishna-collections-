import StaticPage from './StaticPage.jsx'
import { SITE } from '../data/siteConfig.js'

const faq = [
  { q: 'How do I know my saree size / drape length?', a: 'Every saree is 5.5–6.3 metres with an unstitched blouse piece unless noted otherwise on the product page, so one size fits most. Check the "Sizes" section on each product for exact details.' },
  { q: 'Is Cash on Delivery available?', a: 'Yes — Cash on Delivery is available at checkout alongside UPI/Card options.' },
  { q: 'Can I return or exchange a saree?', a: `Yes, within 7 days of delivery, as long as the piece is unworn with tags intact. See our Return Policy for the full process.` },
  { q: 'How long does delivery take?', a: 'Most orders are dispatched within 2–3 business days and delivered within 5–8 business days depending on your location.' },
  { q: 'Do you offer custom blouse stitching?', a: `Not yet through the website — reach out to us at ${SITE.email} and our team can help arrange it.` },
]

export default function FAQ() {
  return (
    <StaticPage
      eyebrow="Help Center"
      title="Frequently Asked Questions"
      intro="Everything you need to know before your saree arrives."
      faq={faq}
    />
  )
}
