import type { Metadata } from "next";
import { BodyClass } from "@/components/layout/BodyClass";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Domain Registration & Transfer - Cleva",
  description: "Domain Registration & Transfer - Find and register your perfect domain with Cleva",
  path: "/domains",
  ogDescription: "Register and transfer domains with Cleva at competitive prices",
  keywords: "Domain Registration, Domain Transfer, Domain Checker, Domain Search",
});

export default function DomainsPage() {
  return (
    <>
      <BodyClass className="page-template" />
      {/* HEADER */}
      <Navbar />
      {/* HERO SECTION */}
      <section className="rts-hero-two rts-hero-two__bg">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-8 col-lg-10">
              <div className="rts-hero-two__content text-center">
                <h1 className="title">
                  Find Your Perfect <span>Domain Name</span>
                </h1>
                <p className="description">Register, transfer, or renew domains at competitive prices</p>
              </div>
            </div>
          </div>
        </div>
        <div className="shape">
          <div className="shape__one">
            <img src="/assets/images/banner/banner__two__shape.svg" alt="" />
          </div>
        </div>
      </section>
      {/* DOMAIN SEARCH */}
      <div className="rts-ds-two cultured__white">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="rts-ds-two__wrapper">
                <form action="#" className="domain-search">
                  <input type="hidden" name="domain" value="register" /> <input type="hidden" name="a" value="add" />{" "}
                  <input type="text" placeholder="Enter domain name (e.g., yoursite.com)" name="query" required />{" "}
                  <button type="submit" name="domain_type" className="domain-btn rts-btn-secondary">
                    Search Domain
                  </button>
                </form>
                <div className="rts-ds-two__domainlist">
                  <div className="single-list">
                    <div className="name">.com</div>
                    <span className="price">
                      from <span rt-currency-symbol="">$</span>
                      <span rt-price="">8.99</span>
                      /yr
                    </span>
                  </div>
                  <div className="single-list">
                    <div className="name">.net</div>
                    <span className="price">
                      from <span rt-currency-symbol="">$</span>
                      <span rt-price="">10.99</span>
                      /yr
                    </span>
                  </div>
                  <div className="single-list">
                    <div className="name">.org</div>
                    <span className="price">
                      from <span rt-currency-symbol="">$</span>
                      <span rt-price="">12.99</span>
                      /yr
                    </span>
                  </div>
                  <div className="single-list">
                    <div className="name">.io</div>
                    <span className="price">
                      from <span rt-currency-symbol="">$</span>
                      <span rt-price="">24.99</span>
                      /yr
                    </span>
                  </div>
                  <div className="single-list">
                    <div className="name">.co</div>
                    <span className="price">
                      from <span rt-currency-symbol="">$</span>
                      <span rt-price="">29.99</span>
                      /yr
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* DOMAIN SERVICES */}
      <section className="rts-service-two cultured__white section__padding">
        <div className="container">
          <div className="row justify-content-center mb--60">
            <div className="col-xl-8">
              <div className="rts-section text-center">
                <h2 className="rts-section__title">Domain Services</h2>
                <p className="rts-section__description">Everything you need to manage your online presence</p>
              </div>
            </div>
          </div>
          <div className="row g-30">
            {/* Domain Registration */}
            <div className="col-lg-4 col-md-6">
              <div className="service-two-small">
                <div className="service-two-small__content">
                  <div className="service-icon">
                    <i className="fa-solid fa-globe" />
                  </div>
                  <h4 className="service-title">Domain Registration</h4>
                  <p className="description">Register a new domain with access to 300+ TLDs at competitive prices.</p>
                </div>
              </div>
            </div>
            {/* Domain Transfer */}
            <div className="col-lg-4 col-md-6">
              <div className="service-two-small">
                <div className="service-two-small__content">
                  <div className="service-icon">
                    <i className="fa-solid fa-arrow-right-arrow-left" />
                  </div>
                  <h4 className="service-title">Domain Transfer</h4>
                  <p className="description">
                    Transfer your domain to Cleva and get one year free with hosting package.
                  </p>
                </div>
              </div>
            </div>
            {/* WHOIS Privacy */}
            <div className="col-lg-4 col-md-6">
              <div className="service-two-small">
                <div className="service-two-small__content">
                  <div className="service-icon">
                    <i className="fa-solid fa-shield-halved" />
                  </div>
                  <h4 className="service-title">WHOIS Privacy</h4>
                  <p className="description">Protect your personal information with our WHOIS privacy protection.</p>
                </div>
              </div>
            </div>
            {/* DNS Management */}
            <div className="col-lg-4 col-md-6">
              <div className="service-two-small">
                <div className="service-two-small__content">
                  <div className="service-icon">
                    <i className="fa-solid fa-server" />
                  </div>
                  <h4 className="service-title">Advanced DNS</h4>
                  <p className="description">Full DNS control with advanced routing and management tools.</p>
                </div>
              </div>
            </div>
            {/* Email Forwarding */}
            <div className="col-lg-4 col-md-6">
              <div className="service-two-small">
                <div className="service-two-small__content">
                  <div className="service-icon">
                    <i className="fa-solid fa-envelope" />
                  </div>
                  <h4 className="service-title">Email Forwarding</h4>
                  <p className="description">Professional email forwarding included with all domain registrations.</p>
                </div>
              </div>
            </div>
            {/* Auto Renewal */}
            <div className="col-lg-4 col-md-6">
              <div className="service-two-small">
                <div className="service-two-small__content">
                  <div className="service-icon">
                    <i className="fa-solid fa-rotate" />
                  </div>
                  <h4 className="service-title">Auto Renewal</h4>
                  <p className="description">Automatic renewal ensures your domain never expires unexpectedly.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* PRICING TABLE */}
      <section className="cultured__white section__padding">
        <div className="container">
          <div className="row justify-content-center mb--60">
            <div className="col-xl-8">
              <div className="rts-section text-center">
                <h2 className="rts-section__title">Domain Extension Pricing</h2>
                <p className="rts-section__description">Competitive prices for popular domain extensions</p>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-12">
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "center" }}>
                  <thead>
                    <tr style={{ backgroundColor: "#f5f5f5", borderBottom: "2px solid #ddd" }}>
                      <th style={{ padding: "15px", textAlign: "left" }}>Domain</th>
                      <th style={{ padding: "15px" }}>Registration</th>
                      <th style={{ padding: "15px" }}>Renewal</th>
                      <th style={{ padding: "15px" }}>Transfer</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: "1px solid #eee" }}>
                      <td style={{ padding: "15px", textAlign: "left" }}>
                        <strong>.com</strong>
                      </td>
                      <td style={{ padding: "15px" }}>$8.99/yr</td>
                      <td style={{ padding: "15px" }}>$8.99/yr</td>
                      <td style={{ padding: "15px" }}>$8.99/yr</td>
                    </tr>
                    <tr style={{ borderBottom: "1px solid #eee" }}>
                      <td style={{ padding: "15px", textAlign: "left" }}>
                        <strong>.net</strong>
                      </td>
                      <td style={{ padding: "15px" }}>$10.99/yr</td>
                      <td style={{ padding: "15px" }}>$10.99/yr</td>
                      <td style={{ padding: "15px" }}>$10.99/yr</td>
                    </tr>
                    <tr style={{ borderBottom: "1px solid #eee" }}>
                      <td style={{ padding: "15px", textAlign: "left" }}>
                        <strong>.org</strong>
                      </td>
                      <td style={{ padding: "15px" }}>$12.99/yr</td>
                      <td style={{ padding: "15px" }}>$12.99/yr</td>
                      <td style={{ padding: "15px" }}>$12.99/yr</td>
                    </tr>
                    <tr style={{ borderBottom: "1px solid #eee" }}>
                      <td style={{ padding: "15px", textAlign: "left" }}>
                        <strong>.biz</strong>
                      </td>
                      <td style={{ padding: "15px" }}>$9.99/yr</td>
                      <td style={{ padding: "15px" }}>$9.99/yr</td>
                      <td style={{ padding: "15px" }}>$9.99/yr</td>
                    </tr>
                    <tr style={{ borderBottom: "1px solid #eee" }}>
                      <td style={{ padding: "15px", textAlign: "left" }}>
                        <strong>.info</strong>
                      </td>
                      <td style={{ padding: "15px" }}>$11.99/yr</td>
                      <td style={{ padding: "15px" }}>$11.99/yr</td>
                      <td style={{ padding: "15px" }}>$11.99/yr</td>
                    </tr>
                    <tr>
                      <td style={{ padding: "15px", textAlign: "left" }}>
                        <strong>.io</strong>
                      </td>
                      <td style={{ padding: "15px" }}>$24.99/yr</td>
                      <td style={{ padding: "15px" }}>$24.99/yr</td>
                      <td style={{ padding: "15px" }}>$24.99/yr</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CTA */}
      <div className="rts-cta-two cultured__white">
        <div className="container">
          <div className="row">
            <div className="rts-cta-two__wrapper">
              <div className="cta-content">
                <span>Don't have a domain yet?</span>
                <h4>Register your domain today</h4>
              </div>
              <div className="cta-btn">
                <a href="#" className="contact__us rts-btn rts-btn-secondary">
                  search domains
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* FOOTER */}
      <Footer />
    </>
  );
}
