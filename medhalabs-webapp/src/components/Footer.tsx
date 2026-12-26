import { EMAIL, PRODUCTS, SOCIALS } from "../content";

const Footer = () => (
  <footer className="site-footer">
    <div className="wrap site-footer-grid">
      <div>
        <p className="footer-brand">
          <b>medhā</b>labs.
        </p>
        <p>
          You bring the problem. We ship the product. Built in Bengaluru, India, since 2022, for
          businesses in any field.
        </p>
      </div>
      <nav aria-label="Services">
        <h2>What we do</h2>
        <a href="/web-development-bangalore/">Web development</a>
        <a href="/ai-development/">AI development</a>
      </nav>
      <nav aria-label="Case studies">
        <h2>Case studies</h2>
        <a href="/awf-analytics/">Dashboards you can check</a>
        <a href="/iswot-adhub/">Ads in one workspace</a>
        <a href="/ai-for-sheet-metal/">Reading hand sketches</a>
      </nav>
      <nav aria-label="Products">
        <h2>Products</h2>
        {PRODUCTS.filter((p) => p.link).map((p) => (
          <a key={p.name} href={p.link} target="_blank" rel="noopener">
            {p.name}
          </a>
        ))}
      </nav>
      <nav aria-label="Contact">
        <h2>Contact</h2>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        {SOCIALS.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
            {s.label}
          </a>
        ))}
      </nav>
    </div>
    <div className="wrap site-footer-base">
      <span>
        © {new Date().getFullYear()} Medhā Labs. Udyam Reg. No. UDYAM-KR-03-0713786
      </span>
      <a href="/privacy/">Privacy</a>
    </div>
  </footer>
);

export default Footer;
