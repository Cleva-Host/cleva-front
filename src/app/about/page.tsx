import type { Metadata } from "next";
import { BodyClass } from "@/components/layout/BodyClass";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About Us - Cleva",
  description: "Your Ultimate Solution for Web Hosting, Domains, and Reseller Services",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <BodyClass className="page-template template-resell" />
      {/* HEADER AREA */}
      <Navbar />
      {/* HEADER AREA END */} {/* shared hosting banner */}
      <div className="rts-hosting-banner rts-hosting-banner-bg banner-default-height">
        <div className="container">
          <div className="row">
            <div className="banner-area">
              <div className="rts-hosting-banner rts-hosting-banner__content about__banner">
                <span className="starting__price" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                  About Cleva
                </span>
                <h1 className="banner-title" data-sal="slide-down" data-sal-delay="200" data-sal-duration="800">
                  A Unique Team Behind Your Online Success
                </h1>
                <p className="slogan" data-sal="slide-down" data-sal-delay="300" data-sal-duration="800">
                  What makes Cleva unique is our extraordinary team of individuals who put their passion into every
                  customer's success.
                </p>
                <div className="hosting-action" data-sal="slide-down" data-sal-delay="200" data-sal-duration="800">
                  <a href="/pricing-three" className="btn__two secondary__bg secondary__color">
                    View Plan <i className="fa-regular fa-arrow-right" />
                  </a>{" "}
                  <a href="/pricing" className="btn__white">
                    Starting @ $10.00/mo
                  </a>
                </div>
              </div>
              <div className="rts-hosting-banner__image about">
                <img src="/assets/images/banner/banner-hero-about.png" width="562" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* shared hosting banner end */} {/* ABOUT RESELLER HOSTING */}
      <div className="rts-about-reseller section__padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 padding-bottom-75">
              <div className="hosting-about-image-bg" />
              <div className="hosting-about-image">
                <div className="img-one">
                  <img src="/assets/images/about/resell/image-1.png" width="378" height="400" alt="" />
                </div>
                <div className="img-two">
                  <img src="/assets/images/about/resell/image-2.png" width="247" height="347" alt="" />
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="hosting-info">
                <h3 className="hosting-info__title" data-sal="slide-down" data-sal-delay="200" data-sal-duration="800">
                  About Reseller Hosting
                </h3>
                <p className="description" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                  Our Reseller Plans let you start your own Hosting Business by selling our white-labeled products.
                </p>
                <div className="single-about-info">
                  <div className="single" data-sal="slide-down" data-sal-delay="200" data-sal-duration="800">
                    <div className="icon">
                      <img src="/assets/images/about/resell/support.svg" alt="" />
                    </div>
                    <div className="content">
                      <h6>24/7 Guru Support</h6>
                      <p className="mb-0">Our custom control panel to use and removes the headache</p>
                    </div>
                  </div>
                  <div className="single" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                    <div className="icon">
                      <img src="/assets/images/about/resell/speed-meter.svg" alt="" />
                    </div>
                    <div className="content">
                      <h6>Up To 20X Faster Turbo</h6>
                      <p className="mb-0">Our custom control panel to use and removes the headache</p>
                    </div>
                  </div>
                </div>
                <a href="/pricing" className="btn__two btn__long secondary__bg secondary__color">
                  View Plan <i className="fa-regular fa-arrow-right" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* ABOUT RESELLER HOSTING END */} {/* ABOUT RESELLER HOSTING */}
      <div className="rts-about-reseller section__padding area-2">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="hosting-info w-550 mt-md-0">
                <h2 className="hosting-info__title" data-sal="slide-down" data-sal-delay="200" data-sal-duration="800">
                  We invest in our employees’ happiness.
                </h2>
                <p className="description" data-sal="slide-down" data-sal-delay="200" data-sal-duration="800">
                  Happy people are eager to grow and make the impossible possible That's why we invest in our employees'
                  happiness.
                </p>
                <div className="feature" data-sal="slide-down" data-sal-delay="300" data-sal-duration="800">
                  <ul className="feature__list gap-5">
                    <li className="feature__item">Unlimited MySQL Databases</li>
                    <li className="feature__item">Full Unix Shell</li>
                    <li className="feature__item">Reseller &amp; Sub Accounts</li>
                    <li className="feature__item">IPv6 Support</li>
                    <li className="feature__item">Cleva Control Panel</li>
                    <li className="feature__item">Access to Raw Log Files</li>
                    <li className="feature__item">Secure Shell (SSH) Access</li>
                    <li className="feature__item">Unlimited SFTP Users</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-6 padding-bottom-75">
              <div className="hosting-about-image-bg" />
              <div className="hosting-about-image">
                <div className="img-one">
                  <img src="/assets/images/about/resell/image-3.png" width="378" height="400" alt="" />
                </div>
                <div className="img-two">
                  <img src="/assets/images/about/resell/image-4.png" width="247" height="347" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* ABOUT RESELLER HOSTING END */} {/* DATA CENTER AREA */}
      <div className="rts-data-center no-bg fix section__padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="rts-section w-790 text-center">
              <h3 className="rts-section__title" data-sal="slide-down" data-sal-delay="300" data-sal-duration="800">
                Data Centers All Around the World
              </h3>
              <p
                className="rts-section__description"
                data-sal="slide-down"
                data-sal-delay="400"
                data-sal-duration="800"
              >
                Our web hosting, WordPress hosting, and cloud hosting plans offer server locations in: USA, Germany
                Egypt , India, Chaina, Brazil, Canada, Russia, Australia and South Africa.
              </p>
            </div>
          </div>
          {/* data center content */}
          <div className="row">
            <div className="col-12">
              <div className="rts-data-center__location">
                <img src="/assets/images/data__center.png" alt="data__center" />
                <ul className="round-shape">
                  <li className="one">
                    <span
                      className="tolltip1"
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      data-bs-custom-class="color-cleva"
                      title="Canada"
                    />{" "}
                    <img src="/assets/images/flag-01.svg" alt="" />
                  </li>
                  <li className="two">
                    <span
                      className="tolltip1"
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      data-bs-custom-class="color-cleva"
                      title="Germany"
                    />{" "}
                    <img src="/assets/images/flag-02.svg" alt="" />
                  </li>
                  <li className="three">
                    <span
                      className="tolltip1"
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      data-bs-custom-class="color-cleva"
                      title="Russia"
                    />{" "}
                    <img src="/assets/images/flag-03.svg" alt="" />
                  </li>
                  <li className="four">
                    <span
                      className="tolltip1"
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      data-bs-custom-class="color-cleva"
                      title="USA"
                    />{" "}
                    <img src="/assets/images/flag-04.svg" alt="" />
                  </li>
                  <li className="five">
                    <span
                      className="tolltip1"
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      data-bs-custom-class="color-cleva"
                      title="Egypt"
                    />{" "}
                    <img src="/assets/images/flag-05.svg" alt="" />
                  </li>
                  <li className="six">
                    <span
                      className="tolltip1"
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      data-bs-custom-class="color-cleva"
                      title="India"
                    />{" "}
                    <img src="/assets/images/flag-06.svg" alt="" />
                  </li>
                  <li className="seven">
                    <span
                      className="tolltip1"
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      data-bs-custom-class="color-cleva"
                      title="China"
                    />{" "}
                    <img src="/assets/images/flag-07.svg" alt="" />
                  </li>
                  <li className="eight">
                    <span
                      className="tolltip1"
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      data-bs-custom-class="color-cleva"
                      title="Brazil"
                    />{" "}
                    <img src="/assets/images/flag-08.svg" alt="" />
                  </li>
                  <li className="nine">
                    <span
                      className="tolltip1"
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      data-bs-custom-class="color-cleva"
                      title="South Africa"
                    />{" "}
                    <img src="/assets/images/flag-09.svg" alt="" />
                  </li>
                  <li className="ten">
                    <span
                      className="tolltip1"
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      data-bs-custom-class="color-cleva"
                      title="Australia"
                    />{" "}
                    <img src="/assets/images/flag-10.svg" alt="" />
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="rts-shape">
          <div className="rts-shape__one" />
          <div className="rts-shape__two" />
          <div className="rts-shape__three" />
          <div className="rts-shape__four" />
        </div>
      </div>
      {/* DATA CENTER AREA END */} {/* COUNTER UP AREA */}
      <div className="rts-counter-up-area">
        <div className="container">
          <ul className="counter-up-area-inner">
            <li className="counter-up-list">
              <div className="icon">
                <img src="/assets/images/about/counter-01.svg" alt="" />
              </div>
              <div className="counter-wrapper">
                <h2 className="title-main">
                  <span className="counter animated fadeInDownBig">200</span>
                  <span className="suffix">+</span>
                </h2>
                <p className="desc">People choose A2</p>
              </div>
            </li>
            <li className="counter-up-list">
              <div className="icon">
                <img src="/assets/images/about/counter-02.svg" alt="" />
              </div>
              <div className="counter-wrapper">
                <h2 className="title-main">
                  <span className="counter animated fadeInDownBig">125</span>
                  <span className="suffix">k</span>
                </h2>
                <p className="desc">Active Services helping</p>
              </div>
            </li>
            <li className="counter-up-list">
              <div className="icon">
                <img src="/assets/images/about/counter-03.svg" alt="" />
              </div>
              <div className="counter-wrapper">
                <h2 className="title-main">
                  <span className="counter animated fadeInDownBig">110</span>
                  <span className="suffix">k</span>
                </h2>
                <p className="desc">People utilizing a2</p>
              </div>
            </li>
            <li className="counter-up-list">
              <div className="icon">
                <img src="/assets/images/about/counter-04.svg" alt="" />
              </div>
              <div className="counter-wrapper">
                <h2 className="title-main">
                  <span className="counter animated fadeInDownBig">17</span>
                  <span className="suffix">m+</span>
                </h2>
                <p className="desc">Domains management</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
      {/* COUNTER UP AREA END */} {/* CLEVA CLIENT FEEDBACK AREA */}
      <div className="rts-client-feedback section__padding">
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
                        Cleva's uptime has been rock solid since we moved three of our client sites over. Support
                        responds in minutes, not days.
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
                        Migrating our agency's hosting to Cleva took less than an hour, and every site loaded faster the
                        moment we switched.
                      </p>
                      <div className="feedback-card__single--author">
                        <div className="author">
                          <img src="/assets/images/testimonials/author.png" height="50" width="50" alt="" />
                        </div>
                        <div className="author__meta">
                          <h6>Amara Chukwu</h6>
                          <span>Founder, Amara Designs</span>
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
                        We manage over 40 domains for clients, and Cleva's renewal reminders alone have saved us from
                        three expired-domain disasters this year.
                      </p>
                      <div className="feedback-card__single--author">
                        <div className="author">
                          <img src="/assets/images/testimonials/author-2.png" height="50" width="50" alt="" />
                        </div>
                        <div className="author__meta">
                          <h6>Daniel Okafor</h6>
                          <span>IT Manager</span>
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
                        Checkout speeds improved noticeably after we switched our store's hosting to Cleva. Our
                        conversion rate went up within the first month.
                      </p>
                      <div className="feedback-card__single--author">
                        <div className="author">
                          <img src="/assets/images/testimonials/author-3.png" height="50" width="50" alt="" />
                        </div>
                        <div className="author__meta">
                          <h6>Samira Bello</h6>
                          <span>E-commerce Owner</span>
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
      <div className="rts-cta-two shared-page-bg pt--120">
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
