import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <span className="logo">Naari</span>
            <p>
              Fine jewellery made in small batches in Jaipur. Gold, pearls and
              gemstones chosen by hand, for the women who wear them every day.
            </p>
          </div>

          <div className="footer-col">
            <h4>Shop</h4>
            <ul>
              <li><Link href="/shop">All jewellery</Link></li>
              <li><Link href="/shop?category=Earrings">Earrings</Link></li>
              <li><Link href="/shop?category=Necklaces">Necklaces</Link></li>
              <li><Link href="/shop?category=Rings">Rings</Link></li>
              <li><Link href="/shop?category=Bracelets">Bracelets</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Care</h4>
            <ul>
              <li><a href="mailto:care@naari.example">care@naari.example</a></li>
              <li><a href="tel:+919800000000">+91 98000 00000</a></li>
              <li><span className="muted">Mon–Sat, 10am–6pm IST</span></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Studio</h4>
            <ul>
              <li><span>14 Johari Bazaar</span></li>
              <li><span>Jaipur 302003, India</span></li>
              <li><span>Visits by appointment</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Naari Jewellery. All rights reserved.</span>
          <span>Secure payments by Stripe</span>
        </div>
      </div>
    </footer>
  );
}
