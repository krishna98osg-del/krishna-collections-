import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/formatPrice.js'
import { fadeUp } from '../utils/animations.js'

const STEPS = ['Address', 'Payment']

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart()
  const navigate = useNavigate()

  const [step, setStep] = useState(0)
  const [placing, setPlacing] = useState(false)
  const [address, setAddress] = useState({
    name: '', phone: '', line1: '', city: '', state: '', pincode: '',
  })
  const [payment, setPayment] = useState('cod')

  if (items.length === 0) {
    return <Navigate to="/cart" replace />
  }

  const shipping = subtotal >= 3000 ? 0 : 149
  const total = subtotal + shipping

  const handleAddressChange = (e) => setAddress({ ...address, [e.target.name]: e.target.value })

  const handleAddressSubmit = (e) => {
    e.preventDefault()
    setStep(1)
  }

  const handlePlaceOrder = () => {
    setPlacing(true)
    // No backend — simulate order processing, then clear cart and redirect.
    setTimeout(() => {
      const orderId = `KC${Date.now().toString().slice(-8)}`
      clearCart()
      navigate('/order-success', { state: { orderId, total } })
    }, 1200)
  }

  return (
    <div className="container-luxe py-12 md:py-16">
      <motion.div variants={fadeUp} initial="hidden" animate="show" className="mb-10">
        <p className="eyebrow text-gold mb-2">Checkout</p>
        <h1 className="font-display italic text-4xl md:text-5xl text-warmblack dark:text-ivory">
          Almost There
        </h1>
      </motion.div>

      {/* Step indicator */}
      <div className="flex items-center gap-3 mb-12 font-body text-xs uppercase tracking-widest2">
        {STEPS.map((label, i) => (
          <div key={label} className="flex items-center gap-3">
            <span className={`flex items-center gap-2 ${i <= step ? 'text-gold' : 'text-warmblack/40 dark:text-ivory/40'}`}>
              <span className={`w-6 h-6 rounded-full grid place-items-center border ${i <= step ? 'border-gold bg-gold text-ivory' : 'border-warmblack/30 dark:border-ivory/30'}`}>
                {i + 1}
              </span>
              {label}
            </span>
            {i < STEPS.length - 1 && <span className="w-8 h-px bg-warmblack/20 dark:bg-ivory/20" />}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          {step === 0 && (
            <motion.form
              variants={fadeUp}
              initial="hidden"
              animate="show"
              onSubmit={handleAddressSubmit}
              className="flex flex-col gap-6"
            >
              <div className="grid sm:grid-cols-2 gap-6">
                <Field label="Full Name" name="name" value={address.name} onChange={handleAddressChange} required />
                <Field label="Phone Number" name="phone" type="tel" value={address.phone} onChange={handleAddressChange} required />
              </div>
              <Field label="Address" name="line1" value={address.line1} onChange={handleAddressChange} required />
              <div className="grid sm:grid-cols-3 gap-6">
                <Field label="City" name="city" value={address.city} onChange={handleAddressChange} required />
                <Field label="State" name="state" value={address.state} onChange={handleAddressChange} required />
                <Field label="Pincode" name="pincode" value={address.pincode} onChange={handleAddressChange} required />
              </div>
              <button
                type="submit"
                className="self-start mt-4 bg-gold hover:bg-gold-dark transition-colors text-ivory font-body text-sm uppercase tracking-widest2 px-8 py-4"
              >
                Continue to Payment
              </button>
            </motion.form>
          )}

          {step === 1 && (
            <motion.div variants={fadeUp} initial="hidden" animate="show" className="flex flex-col gap-4">
              {[
                { id: 'cod', label: 'Cash on Delivery', desc: 'Pay when your saree arrives at your doorstep.' },
                { id: 'upi', label: 'UPI / Card', desc: 'Simulated for this portfolio build — no real payment is processed.' },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`flex items-start gap-4 p-5 border cursor-pointer transition-colors ${
                    payment === opt.id ? 'border-gold bg-gold/5' : 'border-warmblack/15 dark:border-ivory/15'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === opt.id}
                    onChange={() => setPayment(opt.id)}
                    className="mt-1 accent-gold"
                  />
                  <div>
                    <p className="font-body text-sm text-warmblack dark:text-ivory">{opt.label}</p>
                    <p className="font-body text-xs text-warmblack/50 dark:text-ivory/50 mt-1">{opt.desc}</p>
                  </div>
                </label>
              ))}

              <div className="flex items-center gap-4 mt-4">
                <button
                  onClick={() => setStep(0)}
                  className="font-body text-sm uppercase tracking-widest2 text-warmblack/60 dark:text-ivory/60 hover:text-gold transition-colors"
                >
                  ← Back
                </button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={placing}
                  className="flex-1 bg-gold hover:bg-gold-dark disabled:opacity-60 transition-colors text-ivory font-body text-sm uppercase tracking-widest2 px-8 py-4"
                >
                  {placing ? 'Placing Order…' : `Place Order · ${formatPrice(total)}`}
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Summary */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.1 }}
          className="lg:col-span-1 h-fit bg-blush/20 dark:bg-ivory/[0.03] p-7"
        >
          <h2 className="font-display italic text-2xl text-warmblack dark:text-ivory mb-6">Order Summary</h2>
          <div className="flex flex-col gap-4 max-h-64 overflow-y-auto pr-1">
            {items.map((item) => (
              <div key={item.id} className="flex gap-3">
                <img
                  src={item.images?.[0]}
                  alt={item.name}
                  className="w-14 h-18 object-cover bg-blush/30 shrink-0"
                  onError={(e) => { e.currentTarget.style.opacity = 0.15 }}
                />
                <div className="flex-1 flex flex-col justify-center">
                  <p className="font-body text-xs text-warmblack dark:text-ivory leading-tight">{item.name}</p>
                  <p className="font-body text-xs text-warmblack/50 dark:text-ivory/50 mt-1">Qty {item.quantity}</p>
                </div>
                <span className="font-body text-xs text-warmblack dark:text-ivory">
                  {formatPrice(item.finalPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3 font-body text-sm text-warmblack/70 dark:text-ivory/70 mt-6 pt-6 border-t border-warmblack/10 dark:border-ivory/10">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
            </div>
          </div>
          <div className="flex justify-between items-center mt-4 pt-4 border-t border-warmblack/10 dark:border-ivory/10 font-body text-warmblack dark:text-ivory">
            <span className="uppercase text-xs tracking-widest2">Total</span>
            <span className="text-xl">{formatPrice(total)}</span>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

function Field({ label, name, value, onChange, type = 'text', required }) {
  return (
    <div>
      <label className="eyebrow text-warmblack/50 dark:text-ivory/50 block mb-2">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full bg-transparent border-b border-warmblack/20 dark:border-ivory/20 focus:border-gold py-2.5 font-body text-sm text-warmblack dark:text-ivory outline-none transition-colors"
      />
    </div>
  )
}
