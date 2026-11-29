import type { Metadata } from "next";
import { DomainAvailability } from "@/components/forms/DomainAvailability";
import { BodyClass } from "@/components/layout/BodyClass";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Domain Registration - Cleva",
  description: "Your Ultimate Solution for Web Hosting, Domains, and Reseller Services",
  path: "/domain-registration",
});

export default function DomainRegistrationPage() {
  return (
    <>
      <BodyClass className="page-template template-resell" />
      {/* HEADER AREA */}
      <Navbar />
      {/* HEADER AREA END */} {/* HERO BANNER ONE */}
      <section className="rts-hero-three rts-hosting-banner rts-hero__one domain-checker-padding banner-default-height">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <div className="rts-hero__content domain">
                <h1 data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                  Register Your Domain
                </h1>
                <p className="description" data-sal="slide-down" data-sal-delay="200" data-sal-duration="800">
                  Enter the domain that you would like to transfer to Cleva
                </p>
                <DomainAvailability />
                <div className="banner-content-tag">
                  <p className="desc" data-sal-delay="400" data-sal-duration="800">
                    Looking for a new domain name? <a href="/domain-checker">Try domain checker</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="banner-shape-area">
          <img className="three" src="/assets/images/banner/banner-bg-element.svg" alt="" />
        </div>
      </section>
      {/* HERO BANNER ONE END */} {/* CLEVA SECURITY ANNOUNCEMENT SECTION */}
      <section className="rts-hosting-feature-two section__padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div
                className="rts-hosting-feature-two__image"
                data-sal="slide-right"
                data-sal-delay="100"
                data-sal-duration="800"
              >
                <img src="/assets/images/hosting/hosting__feature__two.png" alt="" />
              </div>
            </div>
            <div className="col-lg-5 offset-lg-1">
              <div className="rts-hosting-feature-two__content">
                <div className="rts-section__two">
                  <h6 className="sub__title" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                    feature
                  </h6>
                  <h2 className="title" data-sal="slide-down" data-sal-delay="300" data-sal-duration="800">
                    Advanced Security Features
                  </h2>
                  <p className="description" data-sal="slide-down" data-sal-delay="400" data-sal-duration="800">
                    We’ll move your first website to Cloud ways from any web host for without breaking your live site
                    hosted.
                  </p>
                </div>
                <div className="feature" data-sal="slide-down" data-sal-delay="500" data-sal-duration="800">
                  <ul className="feature__list">
                    <li className="feature__item">Get unlimited SSL security certificates</li>
                    <li className="feature__item">Protect your website from DDoS attacks</li>
                    <li className="feature__item">Secure your files with automatic backups.</li>
                  </ul>
                </div>
                <a
                  href="/pricing"
                  className="rts-btn rts-btn-secondary"
                  data-sal="slide-down"
                  data-sal-delay="600"
                  data-sal-duration="800"
                >
                  get started
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CLEVA SECURITY ANNOUNCEMENT SECTION END */} {/* SUPPORT AREA */}
      <div className="rts-support black__friday--support">
        <div className="container">
          <div className="row">
            <div className="rts-support__wrapper">
              <div className="rts-support__wrapper--content">
                <h3 className="title" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                  24/7 World-Class Support
                </h3>
                <p data-sal="slide-down" data-sal-delay="200" data-sal-duration="800">
                  Ran into trouble? Contact our Customer Success team any time via live chat or email.
                </p>
                <div className="feature" data-sal="slide-down" data-sal-delay="300" data-sal-duration="800">
                  <ul className="feature__list">
                    <li className="feature__item">Receive professional WordPress support</li>
                    <li className="feature__item">Our specialists are available round</li>
                  </ul>
                </div>
                <a href="/support" className="rts-btn rts-btn-primary support-btn">
                  Get Support <i className="fa-regular fa-chevron-right" />
                </a>
              </div>
              <div
                className="rts-support__wrapper--image"
                data-sal="slide-left"
                data-sal-delay="400"
                data-sal-duration="800"
              >
                <img src="/assets/images/support/support__image.svg" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* SUPPORT AREA END */} {/* SHARED HOSTING FAQ */}
      <div className="rts-hosting-faq section__padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="rts-section text-center">
                <h2
                  className="rts-section__title mb-0"
                  data-sal="slide-down"
                  data-sal-delay="100"
                  data-sal-duration="800"
                >
                  Frequently asked questions
                </h2>
              </div>
              <div className="rts-faq__accordion" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                <div className="accordion accordion-flush" id="rts-accordion">
                  <div className="accordion-item active">
                    <div className="accordion-header" id="first">
                      <h4
                        className="accordion-button collapse show"
                        data-bs-toggle="collapse"
                        data-bs-target="#item__one"
                        aria-expanded="false"
                        aria-controls="item__one"
                      >
                        How do I transfer a domain from one host to another?
                      </h4>
                    </div>
                    <div
                      id="item__one"
                      className="accordion-collapse collapse collapse show"
                      aria-labelledby="first"
                      data-bs-parent="#rts-accordion"
                    >
                      <div className="accordion-body">
                        Above all else, we strive to deliver outstanding customer experiences. When you buy a domain
                        name from cleva, we guarantee it will be handed over.
                      </div>
                    </div>
                  </div>
                  <div className="accordion-item">
                    <div className="accordion-header" id="two">
                      <h4
                        className="accordion-button collapsed"
                        data-bs-toggle="collapse"
                        data-bs-target="#item__two"
                        aria-expanded="false"
                        aria-controls="item__two"
                      >
                        How does domain registration work?
                      </h4>
                    </div>
                    <div
                      id="item__two"
                      className="accordion-collapse collapse"
                      aria-labelledby="two"
                      data-bs-parent="#rts-accordion"
                    >
                      <div className="accordion-body">
                        Above all else, we strive to deliver outstanding customer experiences. When you buy a domain
                        name from cleva, we guarantee it will be handed over.
                      </div>
                    </div>
                  </div>
                  <div className="accordion-item">
                    <div className="accordion-header" id="three">
                      <h4
                        className="accordion-button collapsed"
                        data-bs-toggle="collapse"
                        data-bs-target="#item__three"
                        aria-expanded="false"
                        aria-controls="item__three"
                      >
                        Why is domain name registration required?
                      </h4>
                    </div>
                    <div
                      id="item__three"
                      className="accordion-collapse collapse"
                      aria-labelledby="three"
                      data-bs-parent="#rts-accordion"
                    >
                      <div className="accordion-body">
                        Above all else, we strive to deliver outstanding customer experiences. When you buy a domain
                        name from cleva, we guarantee it will be handed over.
                      </div>
                    </div>
                  </div>
                  <div className="accordion-item">
                    <div className="accordion-header" id="four">
                      <h4
                        className="accordion-button collapsed"
                        data-bs-toggle="collapse"
                        data-bs-target="#item__four"
                        aria-expanded="false"
                        aria-controls="item__four"
                      >
                        Why is domain name registration required?
                      </h4>
                    </div>
                    <div
                      id="item__four"
                      className="accordion-collapse collapse"
                      aria-labelledby="four"
                      data-bs-parent="#rts-accordion"
                    >
                      <div className="accordion-body">
                        Above all else, we strive to deliver outstanding customer experiences. When you buy a domain
                        name from cleva, we guarantee it will be handed over.
                      </div>
                    </div>
                  </div>
                  <div className="accordion-item">
                    <div className="accordion-header" id="five">
                      <h4
                        className="accordion-button collapsed"
                        data-bs-toggle="collapse"
                        data-bs-target="#item__five"
                        aria-expanded="false"
                        aria-controls="item__four"
                      >
                        Why is domain name registration required?
                      </h4>
                    </div>
                    <div
                      id="item__five"
                      className="accordion-collapse collapse"
                      aria-labelledby="five"
                      data-bs-parent="#rts-accordion"
                    >
                      <div className="accordion-body">
                        Above all else, we strive to deliver outstanding customer experiences. When you buy a domain
                        name from cleva, we guarantee it will be handed over.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* SHARED HOSTING FAQ END */} {/* CLEVA CTA */}
      <div className="rts-cta-two shared-page-bg">
        <div className="container">
          <div className="row">
            <div className="rts-cta-two__wrapper">
              <div className="cta__shape" />
              <div className="cta-content">
                <span data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                  Need help choosing a plan?
                </span>
                <h4 data-sal="slide-down" data-sal-delay="200" data-sal-duration="800">
                  Need help? We're always here for you.
                </h4>
              </div>
              <div className="cta-btn">
                <a href="#" className="contact__us primary__btn btn__two secondary__bg secondary__color">
                  Go to Live chat Page
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* CLEVA CTA END */} {/* DOMAIN AVAILABILITY JS */}
      {/* FOOTER AREA */}
      <Footer />
    </>
  );
}
