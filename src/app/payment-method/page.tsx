import type { Metadata } from "next";
import { BodyClass } from "@/components/layout/BodyClass";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Payment Methods - Cleva",
  description: "Your Ultimate Solution for Web Hosting, Domains, and Reseller Services",
  path: "/payment-method",
});

export default function PaymentMethodPage() {
  return (
    <>
      <BodyClass className="page-template template-pricing" />
      {/* HEADER AREA */}
      <Navbar />
      {/* HEADER AREA END */} {/* shared hosting banner */}
      <div className="rts-hosting-banner rts-hosting-banner-bg banner-default-height">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="banner-area">
                <div className="rts-hosting-banner rts-hosting-banner__content pricing__banner">
                  <span className="starting__price" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                    Payment Method
                  </span>
                  <h1 className="banner-title" data-sal="slide-down" data-sal-delay="200" data-sal-duration="800">
                    Payment Methods
                  </h1>
                  <p className="slogan" data-sal="slide-down" data-sal-delay="300" data-sal-duration="800">
                    You can purchase our services using a wide range of payment methods.
                  </p>
                  <div className="hosting-action">
                    <a href="/pricing-two" className="btn__two secondary__bg secondary__color">
                      Start Now <i className="fa-regular fa-arrow-right" />
                    </a>
                  </div>
                </div>
                <div className="rts-hosting-banner__image pricing-compare">
                  <img src="/assets/images/banner/pricing/banner__pricing__image.svg" alt="" />
                  <div className="shape__image">
                    <img
                      src="/assets/images/banner/pricing/shape__star.svg"
                      alt=""
                      className="shape__image--one show-hide"
                    />{" "}
                    <img
                      src="/assets/images/banner/pricing/shape__dollar.svg"
                      alt=""
                      className="shape__image--two top-bottom"
                    />{" "}
                    <img
                      src="/assets/images/banner/pricing/shape__dollar-2.svg"
                      alt=""
                      className="shape__image--three"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* shared hosting banner end */} {/* payment option start */}
      <section className="rts-payment-option section__padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="rts-section w-440 text-center">
              <h2 className="rts-section__title" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                Payment Options
              </h2>
              <p
                className="rts-section__description"
                data-sal="slide-down"
                data-sal-delay="300"
                data-sal-duration="800"
              >
                We accept a variety of credit and debit cards, e-wallets, and a wide range of cryptocurrencies.
              </p>
            </div>
          </div>
          <div className="section-inner">
            <div className="row g-5 justify-content-center">
              <div className="col-lg-6">
                <div className="payment-method-wrapper">
                  <h3 className="heading-title">Credit and Debit Cards</h3>
                  <ul className="brand-area">
                    <li>
                      <a href="#">
                        <img src="/assets/images/payment/visa.png" alt="" />
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <img src="/assets/images/payment/master-card.png" alt="" />
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <img src="/assets/images/payment/discover.png" alt="" />
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <img src="/assets/images/payment/diners-club.png" alt="" />
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <img src="/assets/images/payment/maestro.png" alt="" />
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <img src="/assets/images/payment/american-express.png" alt="" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="payment-method-wrapper method-2">
                  <h3 className="heading-title">E-Wallets</h3>
                  <ul className="brand-area">
                    <li>
                      <a href="#">
                        <img src="/assets/images/payment/paypal.png" alt="" />
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <img src="/assets/images/payment/amazon.png" alt="" />
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <img src="/assets/images/payment/skrill.png" alt="" />
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <img src="/assets/images/payment/wise.png" alt="" />
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <img src="/assets/images/payment/ebay.png" alt="" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="payment-method-wrapper method-3">
                  <h3 className="heading-title">Credit and Debit Cards</h3>
                  <ul className="brand-area">
                    <li>
                      <a href="#">
                        <img src="/assets/images/payment/bitcoin.png" alt="" />
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <img src="/assets/images/payment/tron.png" alt="" />
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <img src="/assets/images/payment/ethereum.png" alt="" />
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <img src="/assets/images/payment/litecoin.png" alt="" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* payment option end */} {/* SUPPORT AREA */}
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
                  Payments FAQs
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
                        Why buy a domain name from cleva?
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
      {/* CLEVA CTA END */} {/* FOOTER AREA */}
      <Footer />
    </>
  );
}
