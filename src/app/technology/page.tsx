import type { Metadata } from "next";
import { BodyClass } from "@/components/layout/BodyClass";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Our Technology - Cleva",
  description: "Your Ultimate Solution for Web Hosting, Domains, and Reseller Services",
  path: "/technology",
});

export default function TechnologyPage() {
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
              <div className="rts-hosting-banner rts-hosting-banner__content w-460">
                <span className="starting__price" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                  Technology
                </span>
                <h1 className="banner-title" data-sal="slide-down" data-sal-delay="200" data-sal-duration="800">
                  Premium Hosting Technologies
                </h1>
                <p className="description" data-sal="slide-down" data-sal-delay="300" data-sal-duration="800">
                  Developing smart solutions in-house and adopting the latest speed and security technologies is our
                  passion.
                </p>
              </div>
              <div className="rts-hosting-banner__image vps">
                <img src="/assets/images/banner/banner__vps__image.svg" width="356" height="370" alt="" />{" "}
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
      {/* shared hosting banner end */} {/* CLOUD FEATURE */}
      <section className="rts-cloud-feature section__padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <div className="rts-section">
                <h3 className="title mb-0" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                  High-Performance Platform
                </h3>
              </div>
            </div>
          </div>
          {/* feature single */}
          <div className="row g-30">
            <div
              className="col-lg-4 col-md-6 col-sm-6"
              data-sal="slide-down"
              data-sal-delay="100"
              data-sal-duration="800"
            >
              <div className="cloud-feature">
                <div className="icon">
                  <img src="/assets/images/feature/cloud/1.svg" height="50" width="60" alt="" />
                </div>
                <h4 className="title">Powerful Caching Technology</h4>
                <p className="description">
                  All hosted sites get cached, which improves their performance up to 5 times!
                </p>
              </div>
            </div>
            <div
              className="col-lg-4 col-md-6 col-sm-6"
              data-sal="slide-down"
              data-sal-delay="200"
              data-sal-duration="800"
            >
              <div className="cloud-feature">
                <div className="icon">
                  <img src="/assets/images/feature/cloud/php.svg" height="50" width="60" alt="" />
                </div>
                <h4 className="title">Ultrafast PHP Setup</h4>
                <p className="description">
                  We developed a custom PHP setup that cuts the TTFB (time to first byte) and makes
                </p>
              </div>
            </div>
            <div
              className="col-lg-4 col-md-6 col-sm-6"
              data-sal="slide-down"
              data-sal-delay="100"
              data-sal-duration="800"
            >
              <div className="cloud-feature">
                <div className="icon">
                  <img src="/assets/images/feature/cloud/sql.svg" height="50" width="60" alt="" />
                </div>
                <h4 className="title">Custom MySQL Setup</h4>
                <p className="description">
                  If your site has outgrown the shared hosting solutions it’s time to move to the cloud.
                </p>
              </div>
            </div>
            <div
              className="col-lg-4 col-md-6 col-sm-6"
              data-sal="slide-down"
              data-sal-delay="200"
              data-sal-duration="800"
            >
              <div className="cloud-feature">
                <div className="icon">
                  <img src="/assets/images/feature/cloud/resell.svg" height="50" width="60" alt="" />
                </div>
                <h4 className="title">White-label Reselling</h4>
                <p className="description">
                  If your site has outgrown the shared hosting solutions it’s time to move to the cloud.
                </p>
              </div>
            </div>
            <div
              className="col-lg-4 col-md-6 col-sm-6"
              data-sal="slide-down"
              data-sal-delay="100"
              data-sal-duration="800"
            >
              <div className="cloud-feature">
                <div className="icon">
                  <img src="/assets/images/feature/cloud/backup.svg" height="50" width="60" alt="" />
                </div>
                <h4 className="title">Automated Onsite Backups</h4>
                <p className="description">
                  If your site has outgrown the shared hosting solutions it’s time to move to the cloud.
                </p>
              </div>
            </div>
            <div
              className="col-lg-4 col-md-6 col-sm-6"
              data-sal="slide-down"
              data-sal-delay="200"
              data-sal-duration="800"
            >
              <div className="cloud-feature">
                <div className="icon">
                  <img src="/assets/images/feature/cloud/speed-meter-2.svg" height="50" width="60" alt="" />
                </div>
                <h4 className="title">Top WordPress Performance</h4>
                <p className="description">
                  If your site has outgrown the shared hosting solutions it’s time to move to the cloud.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CLOUD FEATURE END */} {/* PERFORMANCE SECTION */}
      <section className="rts-performance section__padding ">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-xl-6 col-lg-5">
              <div className="performance__image">
                <img src="/assets/images/feature/performance.jpg" alt="" />
              </div>
            </div>
            <div className="col-xl-6 col-lg-7">
              <div className="performance__text w-480  mx-0 mx-lg-auto ml--90">
                <h2 className="fw-bold">High-Performance Platform</h2>
                <p className="description">
                  We launched geographically distributed backups that minimize the risk of date loss and allows for fast
                  data recovery even in case of a serious incident that may affect a whole.
                </p>
                <a href="/wordpress-hosting" className="rts-btn rts-btn-secondary hover-white">
                  get started
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* PERFORMANCE SECTION END */} {/* ABOUT RESELLER HOSTING */}
      <div className="rts-about-reseller section__padding">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="hosting-info">
                <h2
                  className="hosting-info__title mt-0 w-450"
                  data-sal="slide-down"
                  data-sal-delay="200"
                  data-sal-duration="800"
                >
                  Automatic Scaling on Cloud
                </h2>
                <p className="description w-480" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                  We develop unique technologies that facilitate our clients in building and managing their websites.
                  Start with our in-house developed site control panel and go through a wide range of tools for
                  WordPress
                </p>
                <a href="/pricing" className="btn__two btn__long secondary__bg secondary__color">
                  View Plan <i className="fa-regular fa-arrow-right" />
                </a>
              </div>
            </div>
            <div className="col-lg-6  padding-bottom-75">
              <div className="hosting-about-image-bg" />
              <div className="hosting-about-image">
                <div className="img-one">
                  <img src="/assets/images/about/resell/image-1.png" width="378" height="400" alt="" />
                </div>
                <div className="img-two">
                  <img src="/assets/images/feature/scalling.jpg" width="247" height="347" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* ABOUT RESELLER HOSTING END */} {/* CLEVA CTA */}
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
