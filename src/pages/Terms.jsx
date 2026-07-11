import StaticPage from './StaticPage.jsx'

const sections = [
  { heading: 'Use of This Site', body: 'This storefront is a demonstration build. Product listings, prices, and stock status are illustrative and not a live, transactable offer unless explicitly configured with real payment and fulfillment systems.' },
  { heading: 'Orders', body: 'Placing an order on this demo simulates checkout for showcase purposes. No real charge is made and no physical shipment is dispatched from this build.' },
  { heading: 'Intellectual Property', body: 'The Krishna Collections name, layout, and design are part of this portfolio project. Product photography included here is used for demonstration.' },
  { heading: 'Changes', body: 'These terms may be updated at any time without prior notice as the site evolves.' },
]

export default function Terms() {
  return (
    <StaticPage
      eyebrow="Legal"
      title="Terms & Conditions"
      intro="Please read these terms before using the site."
      sections={sections}
    />
  )
}
