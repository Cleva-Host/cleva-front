import type { Metadata } from "next";
import { BodyClass } from "@/components/layout/BodyClass";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Our Partners - Cleva",
  description: "Your Ultimate Solution for Web Hosting, Domains, and Reseller Services",
  path: "/partner",
});

export default function PartnerPage() {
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
                    Partner
                  </span>
                  <h1 className="banner-title" data-sal="slide-down" data-sal-delay="200" data-sal-duration="800">
                    Join Our Partner Program
                  </h1>
                  <div className="feature mb-0" data-sal="slide-down" data-sal-delay="300" data-sal-duration="800">
                    <ul className="feature__list">
                      <li className="feature__item">Up to 20% commissions</li>
                      <li className="feature__item">Simple and secure access management</li>
                    </ul>
                  </div>
                  <div className="hosting-action">
                    <a href="/pricing" className="btn__two secondary__bg secondary__color">
                      Start Now <i className="fa-regular fa-arrow-right" />
                    </a>
                  </div>
                </div>
                <div className="rts-hosting-banner__image partner">
                  <img src="/assets/images/banner/banner__partner__image.svg" alt="" />
                  <div className="shape__image">
                    <img
                      src="/assets/images/banner/banner__partner__image-sm1.svg"
                      alt=""
                      className="shape__image--one"
                    />{" "}
                    <img
                      src="/assets/images/banner/banner__partner__image-sm2.svg"
                      alt=""
                      className="shape__image--two"
                    />{" "}
                    <img
                      src="/assets/images/banner/banner__partner__image-sm3.svg"
                      alt=""
                      className="shape__image--three left-right2"
                    />{" "}
                    <img
                      src="/assets/images/banner/banner__partner__image-sm4.svg"
                      alt=""
                      className="shape__image--four show-hide"
                    />{" "}
                    <img
                      src="/assets/images/banner/banner__partner__image-sm5.svg"
                      alt=""
                      className="shape__image--five left-right2"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* shared hosting banner end */} {/* Feature START */}
      <section className="rts-feature-area partner section__padding">
        <div className="container">
          <div className="section-inner">
            <div className="row gy-40 align-items-center mb--120">
              <div className="col-lg-4">
                <div className="left-side-content">
                  <div className="rts-section">
                    <h2
                      className="rts-section__title mb-0"
                      data-sal="slide-down"
                      data-sal-delay="100"
                      data-sal-duration="800"
                    >
                      Earn Recurring Commissions
                    </h2>
                  </div>
                  <div className="feature mb-0" data-sal="slide-down" data-sal-delay="300" data-sal-duration="800">
                    <ul className="feature__list">
                      <li className="feature__item">Powerful and Unique Tools for Your Email Inbox</li>
                      <li className="feature__item">Get up to 20% commissions per sale.</li>
                      <li className="feature__item">
                        Earn recurring commissions when your clients renew their services.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-lg-8">
                <div className="right-side-image">
                  <img src="/assets/images/feature/dashboard.png" alt="" />
                </div>
              </div>
            </div>
            <div className="row g-5 align-items-center">
              <div className="col-lg-6">
                <div className="left-side-image">
                  <img src="/assets/images/feature/dashboard2.png" alt="" />
                </div>
              </div>
              <div className="col-lg-6">
                <div className="right-side-content">
                  <div className="rts-section">
                    <h2
                      className="rts-section__title mb-0"
                      data-sal="slide-down"
                      data-sal-delay="100"
                      data-sal-duration="800"
                    >
                      Manage All Clients in One Dashboard
                    </h2>
                  </div>
                  <div className="feature mb-0" data-sal="slide-down" data-sal-delay="300" data-sal-duration="800">
                    <ul className="feature__list">
                      <li className="feature__item">View all clients and their services in one dashboard.</li>
                      <li className="feature__item">Save time with bulk management. (coming soon)</li>
                      <li className="feature__item">Monitor performance via client reporting tools. (coming soon)</li>
                      <li className="feature__item">Use our invoicing &amp; billing system. (coming soon)</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Feature END */} {/* SUPPORT AREA */}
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
      {/* SUPPORT AREA END */} {/* CLEVA CLIENT FEEDBACK AREA */}
      <div className="rts-client-feedback bg-white section__padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="rts-section w-500 text-center">
              <h2 className="rts-section__title" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                Our Client Feedback
              </h2>
              <p
                className="rts-section__description"
                data-sal="slide-down"
                data-sal-delay="200"
                data-sal-duration="800"
              >
                We’re honored and humbled by the great feedback we receive from our customers on a daily basis.
              </p>
            </div>
          </div>
          {/* client feedback */}
          <div className="row">
            <div className="feedback-slider">
              <div className="swiper-wrapper">
                {/* single slider */}
                <div className="swiper-slide">
                  <div className="feedback-card">
                    <div className="feedback-card__border" />
                    <div className="feedback-card__single">
                      <div className="quote-icon">
                        <svg width="33" height="27" viewBox="0 0 33 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M3.12927 12.9165H11.1667C11.8905 12.9165 12.5847 13.204 13.0965 13.7159C13.6083 14.2277 13.8958 14.9219 13.8958 15.6457V23.8332C13.8958 24.557 13.6083 25.2512 13.0965 25.763C12.5847 26.2748 11.8905 26.5623 11.1667 26.5623H2.97917C2.25535 26.5623 1.56117 26.2748 1.04935 25.763C0.537536 25.2512 0.25 24.557 0.25 23.8332V14.7587C0.250828 12.2879 0.861546 9.85559 2.02796 7.67749C3.19437 5.49939 4.88041 3.6429 6.93646 2.27275L9.37906 0.635254L10.8801 2.90046L8.4375 4.53796C7.01878 5.48869 5.81394 6.72487 4.89994 8.16753C3.98594 9.61019 3.38288 11.2276 3.12927 12.9165ZM22.2328 12.9165H30.2702C30.994 12.9165 31.6882 13.204 32.2 13.7159C32.7118 14.2277 32.9993 14.9219 32.9993 15.6457V23.8332C32.9993 24.557 32.7118 25.2512 32.2 25.763C31.6882 26.2748 30.994 26.5623 30.2702 26.5623H22.0827C21.3589 26.5623 20.6647 26.2748 20.1529 25.763C19.6411 25.2512 19.3535 24.557 19.3535 23.8332V14.7587C19.3543 12.2879 19.9651 9.85559 21.1315 7.67749C22.2979 5.49939 23.9839 3.6429 26.04 2.27275L28.4962 0.635254L29.9836 2.90046L27.541 4.53796C26.1223 5.48869 24.9175 6.72487 24.0035 8.16753C23.0895 9.61019 22.4864 11.2276 22.2328 12.9165Z"
                            fill="#4C5671"
                          />
                        </svg>
                      </div>
                      <p className="feedback-card__single--text">
                        Partnering with Cleva gave our agency a hosting arm without the overhead of running our own
                        servers.
                      </p>
                      <div className="feedback-card__single--author">
                        <div className="author">
                          <img src="/assets/images/author/author__one.png" height="50" width="50" alt="" />
                        </div>
                        <div className="author__meta">
                          <h6>Zayed Khan</h6>
                          <span>Managing Director</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* single slider end */} {/* single slider */}
                <div className="swiper-slide">
                  <div className="feedback-card">
                    <div className="feedback-card__border" />
                    <div className="feedback-card__single">
                      <div className="quote-icon">
                        <svg width="33" height="27" viewBox="0 0 33 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M3.12927 12.9165H11.1667C11.8905 12.9165 12.5847 13.204 13.0965 13.7159C13.6083 14.2277 13.8958 14.9219 13.8958 15.6457V23.8332C13.8958 24.557 13.6083 25.2512 13.0965 25.763C12.5847 26.2748 11.8905 26.5623 11.1667 26.5623H2.97917C2.25535 26.5623 1.56117 26.2748 1.04935 25.763C0.537536 25.2512 0.25 24.557 0.25 23.8332V14.7587C0.250828 12.2879 0.861546 9.85559 2.02796 7.67749C3.19437 5.49939 4.88041 3.6429 6.93646 2.27275L9.37906 0.635254L10.8801 2.90046L8.4375 4.53796C7.01878 5.48869 5.81394 6.72487 4.89994 8.16753C3.98594 9.61019 3.38288 11.2276 3.12927 12.9165ZM22.2328 12.9165H30.2702C30.994 12.9165 31.6882 13.204 32.2 13.7159C32.7118 14.2277 32.9993 14.9219 32.9993 15.6457V23.8332C32.9993 24.557 32.7118 25.2512 32.2 25.763C31.6882 26.2748 30.994 26.5623 30.2702 26.5623H22.0827C21.3589 26.5623 20.6647 26.2748 20.1529 25.763C19.6411 25.2512 19.3535 24.557 19.3535 23.8332V14.7587C19.3543 12.2879 19.9651 9.85559 21.1315 7.67749C22.2979 5.49939 23.9839 3.6429 26.04 2.27275L28.4962 0.635254L29.9836 2.90046L27.541 4.53796C26.1223 5.48869 24.9175 6.72487 24.0035 8.16753C23.0895 9.61019 22.4864 11.2276 22.2328 12.9165Z"
                            fill="#4C5671"
                          />
                        </svg>
                      </div>
                      <p className="feedback-card__single--text">
                        Every partner ticket I've raised gets a real engineer on it within the hour, not a canned
                        response.
                      </p>
                      <div className="feedback-card__single--author">
                        <div className="author">
                          <img src="/assets/images/author/author__two.png" height="50" width="50" alt="" />
                        </div>
                        <div className="author__meta">
                          <h6>Rubel Hossen</h6>
                          <span>Web Developer</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* single slider end */} {/* single slider */}
                <div className="swiper-slide">
                  <div className="feedback-card">
                    <div className="feedback-card__border" />
                    <div className="feedback-card__single">
                      <div className="quote-icon">
                        <svg width="33" height="27" viewBox="0 0 33 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M3.12927 12.9165H11.1667C11.8905 12.9165 12.5847 13.204 13.0965 13.7159C13.6083 14.2277 13.8958 14.9219 13.8958 15.6457V23.8332C13.8958 24.557 13.6083 25.2512 13.0965 25.763C12.5847 26.2748 11.8905 26.5623 11.1667 26.5623H2.97917C2.25535 26.5623 1.56117 26.2748 1.04935 25.763C0.537536 25.2512 0.25 24.557 0.25 23.8332V14.7587C0.250828 12.2879 0.861546 9.85559 2.02796 7.67749C3.19437 5.49939 4.88041 3.6429 6.93646 2.27275L9.37906 0.635254L10.8801 2.90046L8.4375 4.53796C7.01878 5.48869 5.81394 6.72487 4.89994 8.16753C3.98594 9.61019 3.38288 11.2276 3.12927 12.9165ZM22.2328 12.9165H30.2702C30.994 12.9165 31.6882 13.204 32.2 13.7159C32.7118 14.2277 32.9993 14.9219 32.9993 15.6457V23.8332C32.9993 24.557 32.7118 25.2512 32.2 25.763C31.6882 26.2748 30.994 26.5623 30.2702 26.5623H22.0827C21.3589 26.5623 20.6647 26.2748 20.1529 25.763C19.6411 25.2512 19.3535 24.557 19.3535 23.8332V14.7587C19.3543 12.2879 19.9651 9.85559 21.1315 7.67749C22.2979 5.49939 23.9839 3.6429 26.04 2.27275L28.4962 0.635254L29.9836 2.90046L27.541 4.53796C26.1223 5.48869 24.9175 6.72487 24.0035 8.16753C23.0895 9.61019 22.4864 11.2276 22.2328 12.9165Z"
                            fill="#4C5671"
                          />
                        </svg>
                      </div>
                      <p className="feedback-card__single--text">
                        White-labeling Cleva's infrastructure let us launch a branded hosting product in weeks instead
                        of months.
                      </p>
                      <div className="feedback-card__single--author">
                        <div className="author">
                          <img src="/assets/images/author/author__three.png" height="50" width="50" alt="" />
                        </div>
                        <div className="author__meta">
                          <h6>Ahmad Eamin</h6>
                          <span>Laravel Developer</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* single slider end */} {/* single slider */}
                <div className="swiper-slide">
                  <div className="feedback-card">
                    <div className="feedback-card__border" />
                    <div className="feedback-card__single">
                      <div className="quote-icon">
                        <svg width="33" height="27" viewBox="0 0 33 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M3.12927 12.9165H11.1667C11.8905 12.9165 12.5847 13.204 13.0965 13.7159C13.6083 14.2277 13.8958 14.9219 13.8958 15.6457V23.8332C13.8958 24.557 13.6083 25.2512 13.0965 25.763C12.5847 26.2748 11.8905 26.5623 11.1667 26.5623H2.97917C2.25535 26.5623 1.56117 26.2748 1.04935 25.763C0.537536 25.2512 0.25 24.557 0.25 23.8332V14.7587C0.250828 12.2879 0.861546 9.85559 2.02796 7.67749C3.19437 5.49939 4.88041 3.6429 6.93646 2.27275L9.37906 0.635254L10.8801 2.90046L8.4375 4.53796C7.01878 5.48869 5.81394 6.72487 4.89994 8.16753C3.98594 9.61019 3.38288 11.2276 3.12927 12.9165ZM22.2328 12.9165H30.2702C30.994 12.9165 31.6882 13.204 32.2 13.7159C32.7118 14.2277 32.9993 14.9219 32.9993 15.6457V23.8332C32.9993 24.557 32.7118 25.2512 32.2 25.763C31.6882 26.2748 30.994 26.5623 30.2702 26.5623H22.0827C21.3589 26.5623 20.6647 26.2748 20.1529 25.763C19.6411 25.2512 19.3535 24.557 19.3535 23.8332V14.7587C19.3543 12.2879 19.9651 9.85559 21.1315 7.67749C22.2979 5.49939 23.9839 3.6429 26.04 2.27275L28.4962 0.635254L29.9836 2.90046L27.541 4.53796C26.1223 5.48869 24.9175 6.72487 24.0035 8.16753C23.0895 9.61019 22.4864 11.2276 22.2328 12.9165Z"
                            fill="#4C5671"
                          />
                        </svg>
                      </div>
                      <p className="feedback-card__single--text">
                        The partner portal makes it easy to see commissions and client usage in one place.
                      </p>
                      <div className="feedback-card__single--author">
                        <div className="author">
                          <img src="/assets/images/author/author__four.png" height="50" width="50" alt="" />
                        </div>
                        <div className="author__meta">
                          <h6>Samira Khan</h6>
                          <span>Digital Marketer</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* single slider end */}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* CLEVA CLIENT FEEDBACK AREA END */} {/* CLEVA CTA */}
      <div className="rts-cta-two shared-page-bg ">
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
