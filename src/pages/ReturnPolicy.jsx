import StaticPage from './StaticPage.jsx'

const sections = [
  { heading: '7-Day Return Window', body: 'Returns are accepted within 7 days of delivery if the saree is unworn, unwashed, and has all original tags attached.' },
  { heading: 'How to Initiate a Return', body: 'Contact us with your order ID and reason for return. Once approved, a pickup is arranged from your delivery address.' },
  { heading: 'Non-Returnable Items', body: 'Customized or altered pieces (such as custom blouse stitching) cannot be returned unless the item arrived damaged or defective.' },
  { heading: 'Refunds', body: 'Once the returned item passes quality check, refunds are processed to the original payment method within 5–7 business days.' },
]

export default function ReturnPolicy() {
  return (
    <StaticPage
      eyebrow="Legal"
      title="Return Policy"
      intro="We want you to love your saree — here's how returns work."
      sections={sections}
    />
  )
}
