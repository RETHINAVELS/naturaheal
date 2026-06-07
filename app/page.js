'use client'
import { useState } from 'react'

const medicines = [
  {
    icon: '🍃',
    name: 'Ashwagandha Root',
    desc: 'Stress relief, immunity boost. Powerful natural adaptogen.',
    price: '₹149',
    old: '₹450',
    save: 'Save 67%',
  },
  {
    icon: '🫚',
    name: 'Tulsi Drops',
    desc: 'Respiratory health, cough & cold relief. Ancient herb.',
    price: '₹99',
    old: '₹320',
    save: 'Save 69%',
  },
  {
    icon: '🌾',
    name: 'Triphala Powder',
    desc: 'Digestion, gut health & complete body detox.',
    price: '₹120',
    old: '₹380',
    save: 'Save 68%',
  },
  {
    icon: '🌼',
    name: 'Neem Capsules',
    desc: 'Skin purification & blood sugar balance naturally.',
    price: '₹135',
    old: '₹420',
    save: 'Save 68%',
  },
]

const symptoms = [
  {
    label: 'Stress / Anxiety',
    remedy: 'Ashwagandha Root',
    price: '₹149',
    info: 'Reduces cortisol and calms your nervous system naturally without side effects.',
  },
  {
    label: 'Cold / Cough',
    remedy: 'Tulsi + Ginger Drops',
    price: '₹99',
    info: 'Clears congestion and boosts respiratory immunity with zero chemicals.',
  },
  {
    label: 'Digestion Issues',
    remedy: 'Triphala Powder',
    price: '₹120',
    info: 'Regulates bowel movement and removes toxins from your gut.',
  },
  {
    label: 'Skin Problems',
    remedy: 'Neem + Turmeric Capsules',
    price: '₹135',
    info: 'Anti-bacterial combo that purifies blood and treats acne from within.',
  },
  {
    label: 'Poor Sleep',
    remedy: 'Brahmi + Jatamansi',
    price: '₹165',
    info: 'Promotes deep restful sleep without grogginess the next morning.',
  },
  {
    label: 'Joint / Body Pain',
    remedy: 'Shallaki (Boswellia)',
    price: '₹179',
    info: 'Reduces joint inflammation naturally, gentler on your stomach than NSAIDs.',
  },
]

const faqs = [
  {
    q: 'Are these medicines safe to use?',
    a: 'Yes. All products are sourced from certified farms, tested for purity, and made using traditional Ayurvedic methods with zero harmful chemicals.',
  },
  {
    q: 'Why are your prices so much lower?',
    a: 'We source directly from farmers — no middlemen. The savings go straight to you without cutting corners on quality.',
  },
  {
    q: 'Can I use these alongside regular medicines?',
    a: 'Many products complement conventional treatment, but consult your doctor if you are on prescribed medication.',
  },
  {
    q: 'How fast is delivery across India?',
    a: 'We deliver in 3–5 business days nationwide. Express delivery (1–2 days) is available in major cities.',
  },
]

export default function HomePage() {
  const [activeSymptom, setActiveSymptom] = useState(null)
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <a href="/" className="nav-logo">
          Natura<span>Heal</span>
        </a>
        <ul className="nav-links">
          <li><a href="#shop">Shop</a></li>
          <li><a href="#suggest">Suggest</a></li>
          <li><a href="#compare">Pricing</a></li>
          <li><a href="#contact" className="nav-cta">Order Now</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">🌿 100% Natural · Up to 70% cheaper</span>
          <h1>
            Alternative Medicine <br />
            <em>Affordable for Everyone</em>
          </h1>
          <p className="hero-sub">
            Same healing power as branded medicines — sourced from nature,
            priced honestly. No chemicals. No markups.
          </p>
          <div className="hero-btns">
            <a href="#shop" className="btn-primary">Shop Now</a>
            <a href="#suggest" className="btn-outline">Get a Suggestion</a>
          </div>
        </div>
        <div className="hero-image">🌿</div>
      </section>

      {/* Stats */}
      <div className="stats">
        <div className="stat-item">
          <div className="stat-number">70%</div>
          <div className="stat-label">Lower than pharmacy</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">200+</div>
          <div className="stat-label">Natural products</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">15K+</div>
          <div className="stat-label">Happy customers</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">0</div>
          <div className="stat-label">Harmful chemicals</div>
        </div>
      </div>

      {/* Best Sellers */}
      <section className="section" id="shop">
        <div className="section-header">
          <h2>Our best sellers</h2>
          <p>Natural alternatives at a fraction of the regular price</p>
        </div>
        <div className="medicine-grid">
          {medicines.map((m) => (
            <div className="med-card" key={m.name}>
              <div className="med-icon">{m.icon}</div>
              <div className="med-name">{m.name}</div>
              <div className="med-desc">{m.desc}</div>
              <div className="price-row">
                <span className="price-now">{m.price}</span>
                <span className="price-was">{m.old}</span>
                <span className="save-tag">{m.save}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Symptom Suggester */}
      <section className="section section-alt" id="suggest">
        <div className="section-header" style={{ textAlign: 'center' }}>
          <h2>Medicine suggester</h2>
          <p>Select your symptom — we will recommend the right natural remedy</p>
        </div>
        <div className="suggester-box">
          <h3>What are you feeling?</h3>
          <p>Tap a symptom below to get a personalised suggestion</p>
          <div className="chips">
            {symptoms.map((s) => (
              <button
                key={s.label}
                className={`chip ${activeSymptom?.label === s.label ? 'active' : ''}`}
                onClick={() => setActiveSymptom(s)}
              >
                {s.label}
              </button>
            ))}
          </div>
          <div className={`suggest-result ${activeSymptom ? 'show' : ''}`}>
            {activeSymptom && (
              <>
                <h4>
                  Recommended: {activeSymptom.remedy} —{' '}
                  <span style={{ color: 'var(--green-bright)' }}>
                    {activeSymptom.price}
                  </span>
                </h4>
                <p>{activeSymptom.info}</p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Price Comparison */}
      <section className="section" id="compare">
        <div className="section-header">
          <h2>NaturaHeal vs regular pharmacy</h2>
          <p>Same benefits. Dramatically lower prices. No hidden fees.</p>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="compare-table">
            <thead>
              <tr>
                <th>Product / Feature</th>
                <th>Regular Pharmacy</th>
                <th className="natura-col">NaturaHeal 🌿</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Stress relief</td>
                <td>₹450</td>
                <td className="natura-col">₹149</td>
              </tr>
              <tr>
                <td>Immunity pack</td>
                <td>₹600</td>
                <td className="natura-col">₹220</td>
              </tr>
              <tr>
                <td>Digestion aid</td>
                <td>₹380</td>
                <td className="natura-col">₹120</td>
              </tr>
              <tr>
                <td>Chemicals added</td>
                <td>Many</td>
                <td className="natura-col">Zero</td>
              </tr>
              <tr>
                <td>Side effects</td>
                <td>Common</td>
                <td className="natura-col">Minimal</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section-alt">
        <div className="section-header">
          <h2>What our customers say</h2>
          <p>Real people across India sharing their experience</p>
        </div>
        <div className="testimonial-grid">
          {[
            {
              name: 'Priya, Chennai',
              text: 'Ashwagandha from NaturaHeal changed my sleep and energy completely. So affordable!',
              stars: 5,
            },
            {
              name: 'Ramesh, Coimbatore',
              text: 'Triphala worked better than the expensive tablet I used to take. Highly recommend.',
              stars: 5,
            },
            {
              name: 'Anitha, Madurai',
              text: 'The symptom suggester helped me find the right remedy instantly. Very easy to use.',
              stars: 4,
            },
          ].map((t) => (
            <div className="test-card" key={t.name}>
              <div className="stars">
                {'★'.repeat(t.stars)}{'☆'.repeat(5 - t.stars)}
              </div>
              <p className="test-text">"{t.text}"</p>
              <div className="test-author">— {t.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="section-header">
          <h2>Common questions</h2>
          <p>Everything you need to know before ordering</p>
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <div className="faq-item" key={i}>
              <button
                className="faq-q"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                {f.q}
                <span>{openFaq === i ? '−' : '+'}</span>
              </button>
              <div className={`faq-a ${openFaq === i ? 'open' : ''}`}>
                {f.a}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="contact">
        <div className="footer-brand">
          <h3>NaturaHeal 🌿</h3>
          <p>
            Nature's Medicine, Affordable for All
            <br />
            Made with care in India
          </p>
        </div>
        <div className="footer-links">
          <h4>Shop</h4>
          <ul>
            <li><a href="#">All Products</a></li>
            <li><a href="#">Best Sellers</a></li>
            <li><a href="#">New Arrivals</a></li>
          </ul>
        </div>
        <div className="footer-links">
          <h4>Help</h4>
          <ul>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Track Order</a></li>
            <li><a href="#">Returns</a></li>
          </ul>
        </div>
        <div className="footer-links">
          <h4>Contact</h4>
          <ul>
            <li><a href="mailto:support@naturaheal.in">support@naturaheal.in</a></li>
            <li><a href="#">1800-NATURA</a></li>
          </ul>
        </div>
      </footer>
      <div className="footer-bottom">
        © 2025 NaturaHeal. All rights reserved. | Natural medicines, honest prices.
      </div>
    </>
  )
}
