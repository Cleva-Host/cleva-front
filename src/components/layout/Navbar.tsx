import { customerAppUrl } from "@/lib/config";

export function Navbar() {
  return (
    <>
      <header className="rts-header style-one header__default">
        {/* HEADER TOP AREA */}
        <div className="rts-ht rts-ht__bg">
          <div className="container">
            <div className="row">
              <div className="rts-ht__wrapper">
                <div className="rts-ht__email">
                  <a href="mailto:support@clevahost.com">
                    <img src="/assets/images/icon/email.svg" alt="" className="icon" />
                    support@clevahost.com
                  </a>
                </div>
                <div className="rts-ht__promo">
                  <p>
                    <img className="icon" src="/assets/images/icon/tag--group.svg" alt="" /> Cleva Hosting Sale:
                    Starting at <strong>$1.99/mo</strong> for a limited time
                  </p>
                </div>
                <div className="rts-ht__links">
                  <div className="live-chat-has-dropdown">
                    <a href="#" className="live__chat">
                      <img src="/assets/images/icon/forum.svg" alt="" className="icon" />
                      Live Chat
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* HEADER TOP AREA END */}
        <div className="container">
          <div className="row">
            <div className="rts-header__wrapper">
              {/* FOR LOGO */}
              <div className="rts-header__logo">
                <a href="/" className="site-logo">
                  <img className="logo-white" src="/assets/images/logo/logo-1.svg" alt="Cleva" />{" "}
                  <img className="logo-dark" src="/assets/images/logo/logo-4.svg" alt="Cleva" />
                </a>
              </div>
              {/* FOR NAVIGATION MENU */}
              <nav className="rts-header__menu" id="mobile-menu">
                <div className="hostie-menu">
                  <ul className="list-unstyled hostie-desktop-menu">
                    <li className="menu-item hostie-has-dropdown mega-menu">
                      <a href="#" className="hostie-dropdown-main-element">
                        Domains
                      </a>
                      <div className="rts-mega-menu">
                        <div className="wrapper">
                          <div className="row g-0">
                            <div className="col-lg-6">
                              <ul className="mega-menu-item">
                                <li>
                                  <a href="/domain-registration">
                                    <img src="/assets/images/mega-menu/01.svg" alt="icon" />
                                    <div className="info">
                                      <p>Domain Registration</p>
                                      <span>Register a new domain</span>
                                    </div>
                                  </a>
                                </li>
                                <li>
                                  <a href="/domain-transfer">
                                    <img src="/assets/images/mega-menu/17.svg" alt="icon" />
                                    <div className="info">
                                      <p>Domain Transfer</p>
                                      <span>Move your domain to Cleva</span>
                                    </div>
                                  </a>
                                </li>
                              </ul>
                            </div>
                            <div className="col-lg-6">
                              <ul className="mega-menu-item">
                                <li>
                                  <a href="/domain-checker">
                                    <img src="/assets/images/mega-menu/12.svg" alt="icon" />
                                    <div className="info">
                                      <p>Domain Checker</p>
                                      <span>Find your perfect domain</span>
                                    </div>
                                  </a>
                                </li>
                                <li>
                                  <a href="/whois">
                                    <img src="/assets/images/mega-menu/04.svg" alt="icon" />
                                    <div className="info">
                                      <p>Whois Lookup</p>
                                      <span>See who owns a domain</span>
                                    </div>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                    <li className="menu-item">
                      <a href="/business-mail" className="hostie-dropdown-main-element">
                        Email
                      </a>
                    </li>
                    <li className="menu-item hostie-has-dropdown mega-menu">
                      <a href="#" className="hostie-dropdown-main-element">
                        Hosting
                      </a>
                      <div className="rts-mega-menu">
                        <div className="wrapper">
                          <div className="row g-0">
                            <div className="col-lg-6">
                              <ul className="mega-menu-item">
                                <li>
                                  <a href="/shared-hosting">
                                    <img src="/assets/images/mega-menu/22.svg" alt="icon" />
                                    <div className="info">
                                      <p>Shared Hosting</p>
                                      <span>Manage Shared Hosting</span>
                                    </div>
                                  </a>
                                </li>
                                <li>
                                  <a href="/wordpress-hosting">
                                    <img src="/assets/images/mega-menu/23.svg" alt="icon" />
                                    <div className="info">
                                      <p>WordPress Hosting</p>
                                      <span>WordPress Hosting speed</span>
                                    </div>
                                  </a>
                                </li>
                              </ul>
                            </div>
                            <div className="col-lg-6">
                              <ul className="mega-menu-item">
                                <li>
                                  <a href="/reseller-hosting">
                                    <img src="/assets/images/mega-menu/25.svg" alt="icon" />
                                    <div className="info">
                                      <p>Reseller Hosting</p>
                                      <span>Earn additional revenue</span>
                                    </div>
                                  </a>
                                </li>
                                <li>
                                  <a href="/cloud-hosting">
                                    <img src="/assets/images/mega-menu/29.svg" alt="icon" />
                                    <div className="info">
                                      <p>Cloud Hosting</p>
                                      <span>Manage Cloud Hosting</span>
                                    </div>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                    <li className="menu-item hostie-has-dropdown mega-menu">
                      <a href="#" className="hostie-dropdown-main-element">
                        Server
                      </a>
                      <div className="rts-mega-menu">
                        <div className="wrapper">
                          <ul className="mega-menu-item">
                            <li>
                              <a href="/vps-hosting">
                                <img src="/assets/images/mega-menu/27.svg" alt="icon" />
                                <div className="info">
                                  <p>VPS Hosting</p>
                                  <span>Scalable virtual servers</span>
                                </div>
                              </a>
                            </li>
                            <li>
                              <a href="/dedicated-hosting">
                                <img src="/assets/images/mega-menu/24.svg" alt="icon" />
                                <div className="info">
                                  <p>Dedicated Hosting</p>
                                  <span>Full server, all to yourself</span>
                                </div>
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </li>
                    <li className="menu-item">
                      <a href="/ssl-certificate" className="hostie-dropdown-main-element">
                        Security
                      </a>
                    </li>
                    <li className="menu-item hostie-has-dropdown mega-menu">
                      <a href="#" className="hostie-dropdown-main-element">
                        Resources
                      </a>
                      <div className="rts-mega-menu">
                        <div className="wrapper">
                          <div className="row g-0">
                            <div className="col-lg-6">
                              <ul className="mega-menu-item">
                                <li>
                                  <a href="/knowledgebase">
                                    <img src="/assets/images/mega-menu/11.svg" alt="icon" />
                                    <div className="info">
                                      <p>Knowledgebase</p>
                                      <span>Guides and how-tos</span>
                                    </div>
                                  </a>
                                </li>
                                <li>
                                  <a href="/blog">
                                    <img src="/assets/images/mega-menu/07.svg" alt="icon" />
                                    <div className="info">
                                      <p>Blog</p>
                                      <span>News and updates</span>
                                    </div>
                                  </a>
                                </li>
                                <li>
                                  <a href="/faq">
                                    <img src="/assets/images/mega-menu/09.svg" alt="icon" />
                                    <div className="info">
                                      <p>FAQ</p>
                                      <span>Common questions answered</span>
                                    </div>
                                  </a>
                                </li>
                              </ul>
                            </div>
                            <div className="col-lg-6">
                              <ul className="mega-menu-item">
                                <li>
                                  <a href="/support">
                                    <img src="/assets/images/mega-menu/08.svg" alt="icon" />
                                    <div className="info">
                                      <p>Support</p>
                                      <span>Get help from our team</span>
                                    </div>
                                  </a>
                                </li>
                                <li>
                                  <a href="/contact">
                                    <img src="/assets/images/mega-menu/10.svg" alt="icon" />
                                    <div className="info">
                                      <p>Contact</p>
                                      <span>Reach out to us</span>
                                    </div>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </nav>
              {/* CURRENCY SWITCHER */} {/* FOR HEADER RIGHT */}
              <div className="rts-header__right">
                <div className="easy-currency-switcher switcher-list-content">
                  <form action="#" id="easy_currency_switcher_form" className="easy_currency_switcher_form">
                    <button type="button" className="easy-currency-switcher-toggle">
                      <span className="currency-code" /> <span className="dropdown-icon" />
                    </button>
                    <ul className="easy-currency-switcher-select list has-flag" />
                  </form>
                </div>
                <a href={customerAppUrl("/login")} className="login__btn">
                  Client Area
                </a>{" "}
                <button id="menu-btn" aria-label="Menu" className="mobile__active menu-btn">
                  <i className="fa-sharp fa-solid fa-bars" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
