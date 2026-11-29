export function Footer() {
  return (
    <>
      <footer className="rts-footer transparent footer-style-default">
        <div className="container">
          <div className="row">
            {/* widget */}
            <div className="col-lg-3 col-md-6 col-sm-6 rts-footer__widget--column">
              <div className="rts-footer__widget footer__widget w-230">
                <a href="#" className="footer__logo">
                  <img src="/assets/images/logo/footer__two__logo.svg" alt="" />
                </a>
                <p className="brand-desc address">
                  Cleva Hosting Services <br /> Your City, Your Country
                </p>
                <div className="separator site-default-border" />
                <div className="contact-method">
                  <a href="tel:+18001234567">
                    <span>
                      <i className="fa-regular fa-phone" />
                    </span>
                    +1 (800) 123-4567
                  </a>{" "}
                  <a href="mailto:support@clevahost.com">
                    <span>
                      <i className="fa-light fa-envelope" />
                    </span>
                    support@clevahost.com
                  </a>
                </div>
              </div>
            </div>
            {/* widget end */} {/* widget */}
            <div className="col-lg-3 col-md-3 col-sm-6 rts-footer__widget--column">
              <div className="rts-footer__widget footer__widget extra-padding">
                <h5 className="widget-title">Company</h5>
                <div className="rts-footer__widget--menu ">
                  <ul>
                    <li>
                      <a href="/about">About Us</a>
                    </li>
                    <li>
                      <a href="/blog">News Feed</a>
                    </li>
                    <li>
                      <a href="/privacy">Privacy Policy</a>
                    </li>
                    <li>
                      <a href="/tos">Terms &amp; Conditions</a>
                    </li>
                    <li>
                      <a href="/cookies">Cookies Policy</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* widget end */} {/* widget */}
            <div className="col-lg-3 col-md-6 col-sm-6 rts-footer__widget--column">
              <div className="rts-footer__widget footer__widget">
                <h5 className="widget-title">Hosting</h5>
                <div className="rts-footer__widget--menu">
                  <ul>
                    <li>
                      <a href="/domain-checker">Domain Checker</a>
                    </li>
                    <li>
                      <a href="/domain-transfer">Domain Transfer</a>
                    </li>
                    <li>
                      <a href="/domain-registration">Domain Registration</a>
                    </li>
                    <li>
                      <a href="/data-center">Data Centers</a>
                    </li>
                    <li>
                      <a href="/whois">Whois</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* widget end */} {/* widget */}
            <div className="col-lg-3 col-md-6 col-sm-6 rts-footer__widget--column">
              <div className="rts-footer__widget footer__widget">
                <h5 className="widget-title">Join Our Newsletter</h5>
                <p>We'll send you news and offers.</p>
                <form action="#" className="newsletter">
                  <input type="email" name="email" placeholder="Enter mail" required />{" "}
                  <span className="icon">
                    <i className="fa-regular fa-envelope-open" />
                  </span>{" "}
                  <button type="submit">
                    <i className="fa-regular fa-arrow-right" />
                  </button>
                </form>
                <div className="social__media">
                  <h5>social media</h5>
                  <div className="social__media--list">
                    <a href="#" className="media">
                      <i className="fa-brands fa-facebook-f" />
                    </a>{" "}
                    <a href="#" className="media">
                      <i className="fa-brands fa-instagram" />
                    </a>{" "}
                    <a href="#" className="media">
                      <i className="fa-brands fa-linkedin" />
                    </a>{" "}
                    <a href="#" className="media">
                      <i className="fa-brands fa-x-twitter" />
                    </a>{" "}
                    <a href="#" className="media">
                      <i className="fa-brands fa-behance" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            {/* widget end */}
          </div>
        </div>
      </footer>
      <div className="rts-footer__copyright-two bg-transparent">
        <div className="container">
          <div className="row">
            <div className="rts-footer__copyright-two__wrapper">
              <p className="copyright">© Copyright 2026 Cleva. All Rights Reserved.</p>
              <div className="payment__method">
                <ul>
                  <li>
                    <img src="/assets/images/payment/visa.svg" alt="" />
                  </li>
                  <li>
                    <img src="/assets/images/payment/master-card.svg" alt="" />
                  </li>
                  <li>
                    <img src="/assets/images/payment/paypal.svg" alt="" />
                  </li>
                  <li>
                    <img src="/assets/images/payment/american-express.svg" alt="" />
                  </li>
                  <li>
                    <img src="/assets/images/payment/wise.svg" alt="" />
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* FOOTER AREA END */}
      <div id="anywhere-home" />
      {/* side bar area */}
      <div id="side-bar" className="side-bar header-two">
        <button className="close-icon-menu" aria-label="Close Menu">
          <i className="fa-sharp fa-thin fa-xmark" />
        </button>{" "}
        {/* mobile menu area start */}
        <div className="mobile-menu-main">
          <nav className="nav-main mainmenu-nav mt--30">
            <ul className="mainmenu metismenu" id="mobile-menu-active">
              <li className="has-droupdown">
                <a href="#" className="main">
                  Domains
                </a>
                <ul className="submenu mm-collapse">
                  <li>
                    <a className="mobile-menu-link" href="/domain-registration">
                      Domain Registration
                    </a>
                  </li>
                  <li>
                    <a className="mobile-menu-link" href="/domain-transfer">
                      Domain Transfer
                    </a>
                  </li>
                  <li>
                    <a className="mobile-menu-link" href="/domain-checker">
                      Domain Checker
                    </a>
                  </li>
                  <li>
                    <a className="mobile-menu-link" href="/whois">
                      Whois Lookup
                    </a>
                  </li>
                </ul>
              </li>
              <li>
                <a className="mobile-menu-link main" href="/business-mail">
                  Email
                </a>
              </li>
              <li className="has-droupdown">
                <a href="#" className="main">
                  Hosting
                </a>
                <ul className="submenu mm-collapse">
                  <li>
                    <a className="mobile-menu-link" href="/shared-hosting">
                      Shared Hosting
                    </a>
                  </li>
                  <li>
                    <a className="mobile-menu-link" href="/wordpress-hosting">
                      WordPress Hosting
                    </a>
                  </li>
                  <li>
                    <a className="mobile-menu-link" href="/reseller-hosting">
                      Reseller Hosting
                    </a>
                  </li>
                  <li>
                    <a className="mobile-menu-link" href="/cloud-hosting">
                      Cloud Hosting
                    </a>
                  </li>
                </ul>
              </li>
              <li className="has-droupdown">
                <a href="#" className="main">
                  Server
                </a>
                <ul className="submenu mm-collapse">
                  <li>
                    <a className="mobile-menu-link" href="/vps-hosting">
                      VPS Hosting
                    </a>
                  </li>
                  <li>
                    <a className="mobile-menu-link" href="/dedicated-hosting">
                      Dedicated Hosting
                    </a>
                  </li>
                </ul>
              </li>
              <li>
                <a className="mobile-menu-link main" href="/ssl-certificate">
                  Security
                </a>
              </li>
              <li className="has-droupdown">
                <a href="#" className="main">
                  Resources
                </a>
                <ul className="submenu mm-collapse">
                  <li>
                    <a className="mobile-menu-link" href="/knowledgebase">
                      Knowledgebase
                    </a>
                  </li>
                  <li>
                    <a className="mobile-menu-link" href="/blog">
                      Blog
                    </a>
                  </li>
                  <li>
                    <a className="mobile-menu-link" href="/faq">
                      FAQ
                    </a>
                  </li>
                  <li>
                    <a className="mobile-menu-link" href="/support">
                      Support
                    </a>
                  </li>
                  <li>
                    <a className="mobile-menu-link" href="/contact">
                      Contact
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </nav>
          <ul className="social-area-one pl--20 mt--100">
            <li>
              <a href="https://www.linkedin.com" aria-label="social-link" target="_blank" rel="noopener noreferrer">
                <i className="fa-brands fa-linkedin" />
              </a>
            </li>
            <li>
              <a href="https://www.x.com" aria-label="social-link" target="_blank" rel="noopener noreferrer">
                <i className="fa-brands fa-twitter" />
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com" aria-label="social-link" target="_blank" rel="noopener noreferrer">
                <i className="fa-brands fa-youtube" />
              </a>
            </li>
            <li>
              <a href="https://www.facebook.com" aria-label="social-link" target="_blank" rel="noopener noreferrer">
                <i className="fa-brands fa-facebook-f" />
              </a>
            </li>
          </ul>
        </div>
        {/* mobile menu area end */}
      </div>
      {/* side abr area end */} {/* THEME PRELOADER START */}
      <div className="loader-wrapper">
        <div className="loader" />
        <div className="loader-section section-left" />
        <div className="loader-section section-right" />
      </div>
      {/* THEME PRELOADER END */} {/* BACK TO TOP AREA START */}
      <div className="progress-wrap">
        <svg className="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
          <path
            d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98"
            style={{
              transition: "stroke-dashoffset 10ms linear 0s",
              strokeDasharray: "307.919, 307.919",
              strokeDashoffset: "307.919",
            }}
          />
        </svg>
      </div>
      {/* BACK TO TOP AREA EDN */} {/* All Plugin */}
      {/* currency js */}
      {/* main js */}
    </>
  );
}
