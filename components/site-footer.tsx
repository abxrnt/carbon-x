export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-shell">
          <div className="footer-cta">
            <div>
              <h2>Build a product where climate action has visible value.</h2>
              <p>
                Carbon-X is designed to turn sustainability from passive intent
                into repeatable, rewarding behavior.
              </p>
            </div>

            <a href="mailto:hello@carbon-x.com" className="button button-primary">
              Contact the team
            </a>
          </div>

          <div className="footer-grid">
            <div className="footer-brand">
              <div className="brand-lockup">
                <span className="brand-mark" aria-hidden="true">
                  <svg viewBox="0 0 32 32" fill="none">
                    <path
                      d="M24.6 9.4c0 8.4-6.8 15.2-15.2 15.2-1.7 0-3.3-.3-4.8-.8 1.8-6.9 7.4-12.2 14.4-13.5-.8 2.1-2.3 4-4.2 5.3 3.7-.4 7-2.4 9.2-5.6.4-.2.6-.4.6-.6Z"
                      className="brand-stroke"
                    />
                    <path
                      d="M13.7 7.2c6.1 0 11 4.9 11 11 0 1.7-.4 3.4-1.1 4.8-2.8-2.8-4.4-6.6-4.4-10.7 0-1.2.1-2.3.4-3.4-2.2.1-4.3.8-6.1 2 .9-2 2.5-3.7 4.6-4.8-.8-.6-2.5-.9-4.4-.9Z"
                      className="brand-fill"
                    />
                  </svg>
                </span>
                <span>Carbon-X</span>
              </div>
              <p>
                Incentivized climate action for users who need a reason to make
                better daily choices and keep making them.
              </p>
            </div>

            <div className="footer-column">
              <h3>Product</h3>
              <a href="#features">Features</a>
              <a href="#how-it-works">How it works</a>
              <a href="#rewards">Rewards</a>
              <a href="#beta">Beta</a>
            </div>

            <div className="footer-column">
              <h3>Company</h3>
              <a href="#audience">Who we serve</a>
              <a href="#roles">Open roles</a>
              <a href="mailto:hello@carbon-x.com">Contact</a>
              <a href="#top">Back to top</a>
            </div>

            <div className="footer-column">
              <h3>Get in touch</h3>
              <p>hello@carbon-x.com</p>
              <p>India</p>
              <p>Phase 1 MVP in beta testing</p>
            </div>
          </div>

          <div className="footer-bottom">
            <span>Carbon-X</span>
            <span>Sustainability should be financially viable.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
