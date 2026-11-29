import type { Metadata } from "next";
import { BodyClass } from "@/components/layout/BodyClass";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Data Centers - Cleva",
  description: "Your Ultimate Solution for Web Hosting, Domains, and Reseller Services",
  path: "/data-center",
});

export default function DataCenterPage() {
  return (
    <>
      <BodyClass className="page-template template-pricing" />
      {/* HEADER AREA */}
      <Navbar />
      {/* HEADER AREA END */} {/* shared hosting banner */}
      <div className="rts-hosting-banner rts-hosting-banner-bg banner-default-height">
        <div className="container">
          <div className="row justify-content-sm-center">
            <div className="banner-area">
              <div className="rts-hosting-banner rts-hosting-banner__content w-530">
                <span className="starting__price" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                  Data Center
                </span>
                <h1 className="banner-title" data-sal="slide-down" data-sal-delay="200" data-sal-duration="800">
                  Modern And Green Data Centers
                </h1>
                <div className="feature mb-0" data-sal="slide-down" data-sal-delay="300" data-sal-duration="800">
                  <ul className="feature__list">
                    <li className="feature__item">High redundancy &amp; availability</li>
                    <li className="feature__item">Fast connectivity and low latency</li>
                  </ul>
                </div>
              </div>
              <div className="rts-hosting-banner__image vps">
                <img src="/assets/images/banner/banner__vps__image.svg" alt="" />{" "}
                <img
                  className="shape-image one top-bottom2"
                  src="/assets/images/banner/banner__vps__image-sm1.svg"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* shared hosting banner end */} {/* CLEVA FEATURE AREA */}
      <section className="rts-feature-six section__padding business">
        <div className="container">
          <div className="row">
            <div className="rts-section text-center">
              <h2 className="rts-section__title" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                Cleva Email Key Features
              </h2>
              <p
                className="rts-section__description"
                data-sal="slide-down"
                data-sal-delay="300"
                data-sal-duration="800"
              >
                Powerful and Unique Tools for Your Email Inbox
              </p>
            </div>
          </div>
          <div className="row gy-30 justify-content-sm-center">
            <div
              className="col-lg-3 col-md-6 col-sm-10"
              data-sal="slide-down"
              data-sal-delay="500"
              data-sal-duration="800"
            >
              <div className="single__feature">
                <div className="single__feature--box text-center">
                  <div className="single__feature--box-icon m-auto">
                    <img src="/assets/images/feature/feature-12.svg" alt="" />
                  </div>
                  <h5 className="single__feature--box-title">High redundancy</h5>
                  <p className="single__feature--box-description">
                    Maintain and access all of your accounts in one place.
                  </p>
                </div>
              </div>
            </div>
            <div
              className="col-lg-3 col-md-6 col-sm-10"
              data-sal="slide-down"
              data-sal-delay="600"
              data-sal-duration="800"
            >
              <div className="single__feature">
                <div className="single__feature--box text-center">
                  <div className="single__feature--box-icon m-auto">
                    <img src="/assets/images/feature/feature-13.svg" alt="" />
                  </div>
                  <h5 className="single__feature--box-title">Multi-layered security</h5>
                  <p className="single__feature--box-description">
                    So your conversations continue no matter where you are.
                  </p>
                </div>
              </div>
            </div>
            <div
              className="col-lg-3 col-md-6 col-sm-10"
              data-sal="slide-down"
              data-sal-delay="700"
              data-sal-duration="800"
            >
              <div className="single__feature">
                <div className="single__feature--box text-center">
                  <div className="single__feature--box-icon m-auto">
                    <img src="/assets/images/feature/feature-14.svg" alt="" />
                  </div>
                  <h5 className="single__feature--box-title">Green-friendly hosting</h5>
                  <p className="single__feature--box-description">
                    Don't start from scratch: bring along existing emails
                  </p>
                </div>
              </div>
            </div>
            <div
              className="col-lg-3 col-md-6 col-sm-10"
              data-sal="slide-down"
              data-sal-delay="800"
              data-sal-duration="800"
            >
              <div className="single__feature">
                <div className="single__feature--box text-center">
                  <div className="single__feature--box-icon m-auto">
                    <img src="/assets/images/feature/feature-15.svg" alt="" />
                  </div>
                  <h5 className="single__feature--box-title">Fast connectivity</h5>
                  <p className="single__feature--box-description">
                    Mistakes happen and you can fix them. Undo a sent email
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CLEVA FEATURE AREA END */} {/* CDN NETWORK */}
      <div className="rts-cdn-feature pb--120">
        <div className="container">
          <div className="row g-40  align-items-center">
            <div className="col-xl-5 col-lg-6">
              <div className="cdn-images">
                <img src="/assets/images/feature/cdn.jpg" alt="" />
              </div>
            </div>
            <div className="col-xl-6 col-lg-6">
              <div className="cdn-description">
                <h2 className="title fw-bold">Global CDN network</h2>
                <p className="description mb-4">
                  Cleva customers enjoy a free in-house built CDN service that significantly speeds up the loading speed
                  for all your site visitors across the globe. With our CDN, your site content is cached
                </p>
                <div
                  className="feature style-two m-0"
                  data-sal="slide-down"
                  data-sal-delay="500"
                  data-sal-duration="800"
                >
                  <ul className="feature__list">
                    <li className="feature__item">Our CDN locations includes Tokyo (Japan)</li>
                    <li className="feature__item">Warsaw (Poland), Hamina (Finland), London (England)</li>
                    <li className="feature__item">Madrid (Spain), Eemshaven (Netherlands), Paris (France)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* CDN NETWORK END */} {/* SUPPORT AREA */}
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
      {/* SUPPORT AREA END */} {/* DATA CENTER AREA */}
      <div className="rts-data-center no-bg fix section__padding">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="rts-section text-center">
                <h3 className="rts-section__title" data-sal="slide-down" data-sal-delay="300" data-sal-duration="800">
                  Globally distributed infrastructure
                </h3>
                <p
                  className="rts-section__description w-790"
                  data-sal="slide-down"
                  data-sal-delay="400"
                  data-sal-duration="800"
                >
                  Our web hosting, WordPress hosting, and cloud hosting plans offer server locations in: USA, Germany
                  Egypt , India, Chaina, Brazil, Canada, Russia, Australia and South Africa.
                </p>
              </div>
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
      </div>
      {/* DATA CENTER AREA END */} {/* CLEVA CTA */}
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
