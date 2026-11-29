import type { Metadata } from "next";
import { BodyClass } from "@/components/layout/BodyClass";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Cloud Hosting - Cleva",
  description: "Your Ultimate Solution for Web Hosting, Domains, and Reseller Services",
  path: "/cloud-hosting",
});

export default function CloudHostingPage() {
  return (
    <>
      <BodyClass className="page-template template-cloud" />
      {/* HEADER AREA */}
      <Navbar />
      {/* HEADER AREA END */} {/* shared hosting banner */}
      <div className="rts-hosting-banner rts-hosting-banner-bg banner-default-height">
        <div className="container">
          <div className="row justify-content-sm-center">
            <div className="banner-area">
              <div className="rts-hosting-banner rts-hosting-banner__content cloud__banner">
                <span className="starting__price" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                  Cloud Hosting
                </span>
                <h1 className="banner-title" data-sal="slide-down" data-sal-delay="200" data-sal-duration="800">
                  Scalable Cloud Infrastructure
                </h1>
                <p className="slogan" data-sal="slide-down" data-sal-delay="300" data-sal-duration="800">
                  Spin up cloud servers in seconds and scale resources on demand.
                </p>
                <div className="hosting-action">
                  <a href="/pricing" className="btn__two secondary__bg secondary__color">
                    View Plans <i className="fa-regular fa-arrow-right" />
                  </a>{" "}
                  <a href="/pricing-two" className="btn__white">
                    Starting @ $12.99/mo
                  </a>
                </div>
              </div>
              <div className="rts-hosting-banner__image">
                <img src="/assets/images/banner/banner__cloud__image.png" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* shared hosting banner end */} {/* CLOUD FEATURE */}
      <section className="rts-cloud-feature section__padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="rts-section w-500">
              <h2 className="title" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                Host on The Cloud to Keep Growing
              </h2>
            </div>
          </div>
          {/* feature single */}
          <div className="row g-30">
            <div
              className="col-lg-4 col-md-6 col-sm-6"
              data-sal="slide-down"
              data-sal-delay="200"
              data-sal-duration="800"
            >
              <div className="cloud-feature">
                <div className="icon">
                  <img src="/assets/images/feature/cloud/1.svg" height="50" width="60" alt="" />
                </div>
                <h4 className="title">Dedicated IP</h4>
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
                  <img src="/assets/images/feature/cloud/2.svg" height="50" width="60" alt="" />
                </div>
                <h4 className="title">Guaranteed Resources</h4>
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
                  <img src="/assets/images/feature/cloud/ssl.svg" height="50" width="60" alt="" />
                </div>
                <h4 className="title">SSL Included</h4>
                <p className="description">
                  If your site has outgrown the shared hosting solutions it’s time to move to the cloud.
                </p>
              </div>
            </div>
            <div
              className="col-lg-4 col-md-6 col-sm-6"
              data-sal="slide-down"
              data-sal-delay="300"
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
              data-sal-delay="300"
              data-sal-duration="800"
            >
              <div className="cloud-feature">
                <div className="icon">
                  <img src="/assets/images/feature/cloud/cloud.svg" height="50" width="60" alt="" />
                </div>
                <h4 className="title">Daily Backups</h4>
                <p className="description">
                  If your site has outgrown the shared hosting solutions it’s time to move to the cloud.
                </p>
              </div>
            </div>
            <div
              className="col-lg-4 col-md-6 col-sm-6"
              data-sal="slide-down"
              data-sal-delay="300"
              data-sal-duration="800"
            >
              <div className="cloud-feature">
                <div className="icon">
                  <img src="/assets/images/feature/cloud/collaboration.svg" height="50" width="60" alt="" />
                </div>
                <h4 className="title">Collaboration Tools</h4>
                <p className="description">
                  If your site has outgrown the shared hosting solutions it’s time to move to the cloud.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CLOUD FEATURE END */} {/* PRICING PLAN START */}
      <div className="rts-pricing-plan section__padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="rts-section  text-center">
              <h2 className="rts-section__title" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                Choose Your Cloud Plan
              </h2>
              <p
                className="rts-section__description w-450"
                data-sal="slide-down"
                data-sal-delay="300"
                data-sal-duration="800"
              >
                Pay only for what you use, with resources you can scale up in seconds.
              </p>
            </div>
          </div>
          <div className="row">
            <div
              className="row justify-content-center"
              data-sal="slide-down"
              data-sal-delay="500"
              data-sal-duration="800"
            >
              <div className="col-lg-4 col-md-5">
                <div className="rts-pricing-plan__tab plan__tab">
                  <div className="tab__button">
                    <div className="tab__button__item">
                      <button className="tab__price active" data-tab="monthly">
                        monthly
                      </button>{" "}
                      <button className="tab__price" data-tab="yearly">
                        yearly
                      </button>
                    </div>
                  </div>
                  <div className="discount">
                    <span className="line">
                      <img src="/assets/images/pricing/offer__vactor.svg" height="20" width="85" alt="" />
                    </span>
                    <p>20% save</p>
                  </div>
                </div>
              </div>
            </div>
            {/* PRICING PLAN */}
            <div className="price__content open" id="monthly">
              <div className="row g-30 monthly">
                {/* single card */}
                <div className="col-lg-3 col-md-6 col-sm-6">
                  <div className="card-plan">
                    <div className="card-plan__package">
                      <div className="icon">
                        <img src="/assets/images/pricing/basic.svg" height="30" width="30" alt="" />
                      </div>
                      <h4 className="package__name">Cloud Starter</h4>
                    </div>
                    <p className="card-plan__desc">2 vCPU, 2GB RAM, 40GB SSD</p>
                    <div className="card-plan__offer">
                      <span className="past-price">
                        <span rt-currency-symbol="">$</span>
                        <span rt-price="">21.99</span>
                      </span>{" "}
                      <span className="offer-given">Save 60%</span>
                    </div>
                    <h5 className="card-plan__price">
                      <sup rt-currency-symbol="">$</sup> <span rt-price="">12.99</span>
                      <sub>/ month</sub>
                    </h5>
                    <div className="card-plan__cartbtn">
                      <a href="#">add to cart</a>
                    </div>
                    <p className="card-plan__renew-price">
                      <span rt-currency-symbol="">$</span> <span rt-price="">12.99</span> /mo when you renew
                    </p>
                    <div className="card-plan__feature">
                      <ul className="card-plan__feature--list">
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 1 Website
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Explore, discover, and learn on our innovative and informative website."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Standard Performance
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Unlock superior online experiences with our standard performance solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 24/7/365 Support
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva provides reliable 24/7 support for your hosting needs, ensuring assistance whenever you require help."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> Free Email
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva offers complimentary email services, empowering your online communication with reliable and secure free email solutions."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> Unlimited Bandwidth
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva provides unlimited bandwidth, ensuring seamless data transfer for your website's optimal performance and user experience."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> 100 GB SSD Storage
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Elevate your online presence with Cleva, offering unlimited bandwidth for your domain, ensuring optimal performance and seamless data flow."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Free SSL
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Secure your website with Cleva's unlimited free SSL certificates, ensuring encrypted and safe online transactions for your users."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 99.9% Uptime Guarantee
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva guarantees 99% uptime, ensuring your website is consistently available and reliable for visitors around the clock."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> Web Application Firewall
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Enhance your website's security with Cleva's Web Application Firewall, protecting against online threats and ensuring a safe online environment."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-trigered">
                          <span className="text">
                            More Features <i className="fa-sharp fa-regular fa-chevron-down" />
                          </span>
                        </li>
                      </ul>
                      <ul className="card-plan__feature--list more__feature">
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 100 GB SSD Storage
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva offers generous hosting with 100GB SSD storage, providing ample space for your data and ensuring high-performance storage solutions."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Free SSL
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Secure your website with Cleva's unlimited free SSL certificates, ensuring encrypted and safe online transactions for your users."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 99.9% Uptime Guarantee
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva guarantees 99% uptime, ensuring your website is consistently available and reliable for visitors around the clock."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> Web Application Firewall
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Enhance your website's security with Cleva's Web Application Firewall, protecting against online threats and ensuring a safe online environment."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-trigered">
                          <span className="text">
                            See less Features <i className="fa-sharp fa-regular fa-chevron-up" />
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                {/* single card end */} {/* single card */}
                <div className="col-lg-3 col-md-6 col-sm-6">
                  <div className="card-plan">
                    <div className="card-plan__package">
                      <div className="icon">
                        <img src="/assets/images/pricing/premium.svg" height="30" width="30" alt="" />
                      </div>
                      <h4 className="package__name">Cloud Growth</h4>
                    </div>
                    <p className="card-plan__desc">4 vCPU, 4GB RAM, 80GB SSD</p>
                    <div className="card-plan__offer">
                      <span className="past-price">
                        <span rt-currency-symbol="">$</span>
                        <span rt-price="">37.99</span>
                      </span>{" "}
                      <span className="offer-given">Save 60%</span>
                    </div>
                    <h5 className="card-plan__price">
                      <sup rt-currency-symbol="">$</sup> <span rt-price="">22.99</span> <sub>/ month</sub>
                    </h5>
                    <div className="card-plan__cartbtn">
                      <a href="#">add to cart</a>
                    </div>
                    <p className="card-plan__renew-price">
                      <span rt-currency-symbol="">$</span> <span rt-price="">22.99</span> /mo when you renew
                    </p>
                    <div className="card-plan__feature">
                      <ul className="card-plan__feature--list">
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 1 Website
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Explore, discover, and learn on our innovative and informative website."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Standard Performance
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Unlock superior online experiences with our standard performance solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 24/7/365 Support
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva provides reliable 24/7 support for your hosting needs, ensuring assistance whenever you require help."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> Free Email
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva offers complimentary email services, empowering your online communication with reliable and secure free email solutions."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> Unlimited Bandwidth
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva provides unlimited bandwidth, ensuring seamless data transfer for your website's optimal performance and user experience."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> 100 GB SSD Storage
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Elevate your online presence with Cleva, offering unlimited bandwidth for your domain, ensuring optimal performance and seamless data flow."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Free SSL
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Secure your website with Cleva's unlimited free SSL certificates, ensuring encrypted and safe online transactions for your users."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 99.9% Uptime Guarantee
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva guarantees 99% uptime, ensuring your website is consistently available and reliable for visitors around the clock."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Web Application Firewall
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Enhance your website's security with Cleva's Web Application Firewall, protecting against online threats and ensuring a safe online environment."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-trigered">
                          <span className="text">
                            More Features <i className="fa-sharp fa-regular fa-chevron-down" />
                          </span>
                        </li>
                      </ul>
                      <ul className="card-plan__feature--list more__feature">
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 100 GB SSD Storage
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva offers generous hosting with 100GB SSD storage, providing ample space for your data and ensuring high-performance storage solutions."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Free SSL
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Secure your website with Cleva's unlimited free SSL certificates, ensuring encrypted and safe online transactions for your users."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 99.9% Uptime Guarantee
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva guarantees 99% uptime, ensuring your website is consistently available and reliable for visitors around the clock."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> Web Application Firewall
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Enhance your website's security with Cleva's Web Application Firewall, protecting against online threats and ensuring a safe online environment."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-trigered">
                          <span className="text">
                            See less Features <i className="fa-sharp fa-regular fa-chevron-up" />
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                {/* single card end */} {/* single card */}
                <div className="col-lg-3 col-md-6 col-sm-6">
                  <div className="card-plan active">
                    <div className="popular-tag">most popular</div>
                    <div className="card-plan__package">
                      <div className="icon">
                        <img src="/assets/images/pricing/business.svg" height="30" width="30" alt="" />
                      </div>
                      <h4 className="package__name">Cloud Business</h4>
                    </div>
                    <p className="card-plan__desc">6 vCPU, 8GB RAM, 160GB SSD</p>
                    <div className="card-plan__offer">
                      <span className="past-price">
                        <span rt-currency-symbol="">$</span>
                        <span rt-price="">64.99</span>
                      </span>{" "}
                      <span className="offer-given">Save 60%</span>
                    </div>
                    <h5 className="card-plan__price">
                      <sup rt-currency-symbol="">$</sup> <span rt-price="">39.99</span> <sub>/ month</sub>
                    </h5>
                    <div className="card-plan__cartbtn">
                      <a href="#">add to cart</a>
                    </div>
                    <p className="card-plan__renew-price">
                      <span rt-currency-symbol="">$</span> <span rt-price="">39.99</span> /mo when you renew
                    </p>
                    <div className="card-plan__feature">
                      <ul className="card-plan__feature--list">
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 1 Website
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Explore, discover, and learn on our innovative and informative website."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Standard Performance
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Unlock superior online experiences with our standard performance solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 24/7/365 Support
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva provides reliable 24/7 support for your hosting needs, ensuring assistance whenever you require help."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> Free Email
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva offers complimentary email services, empowering your online communication with reliable and secure free email solutions."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> Unlimited Bandwidth
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva provides unlimited bandwidth, ensuring seamless data transfer for your website's optimal performance and user experience."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 100 GB SSD Storage
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Elevate your online presence with Cleva, offering unlimited bandwidth for your domain, ensuring optimal performance and seamless data flow."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Free SSL
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Secure your website with Cleva's unlimited free SSL certificates, ensuring encrypted and safe online transactions for your users."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 99.9% Uptime Guarantee
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva guarantees 99% uptime, ensuring your website is consistently available and reliable for visitors around the clock."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Web Application Firewall
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Enhance your website's security with Cleva's Web Application Firewall, protecting against online threats and ensuring a safe online environment."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-trigered">
                          <span className="text">
                            More Features <i className="fa-sharp fa-regular fa-chevron-down" />
                          </span>
                        </li>
                      </ul>
                      <ul className="card-plan__feature--list more__feature">
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 100 GB SSD Storage
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva offers generous hosting with 100GB SSD storage, providing ample space for your data and ensuring high-performance storage solutions."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Free SSL
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Secure your website with Cleva's unlimited free SSL certificates, ensuring encrypted and safe online transactions for your users."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 99.9% Uptime Guarantee
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva guarantees 99% uptime, ensuring your website is consistently available and reliable for visitors around the clock."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> Web Application Firewall
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Enhance your website's security with Cleva's Web Application Firewall, protecting against online threats and ensuring a safe online environment."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-trigered">
                          <span className="text">
                            See less Features <i className="fa-sharp fa-regular fa-chevron-up" />
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                {/* single card end */} {/* single card */}
                <div className="col-lg-3 col-md-6 col-sm-6">
                  <div className="card-plan ">
                    <div className="card-plan__package">
                      <div className="icon">
                        <img src="/assets/images/pricing/cloud.svg" height="30" width="30" alt="" />
                      </div>
                      <h4 className="package__name">Cloud Enterprise</h4>
                    </div>
                    <p className="card-plan__desc">8 vCPU, 16GB RAM, 320GB SSD</p>
                    <div className="card-plan__offer">
                      <span className="past-price">
                        <span rt-currency-symbol="">$</span>
                        <span rt-price="">114.99</span>
                      </span>{" "}
                      <span className="offer-given">Save 60%</span>
                    </div>
                    <h5 className="card-plan__price">
                      <sup rt-currency-symbol="">$</sup> <span rt-price="">69.99</span> <sub>/ month</sub>
                    </h5>
                    <div className="card-plan__cartbtn">
                      <a href="#">add to cart</a>
                    </div>
                    <p className="card-plan__renew-price">
                      <span rt-currency-symbol="">$</span> <span rt-price="">69.99</span> /mo when you renew
                    </p>
                    <div className="card-plan__feature">
                      <ul className="card-plan__feature--list">
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 1 Website
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Explore, discover, and learn on our innovative and informative website."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Standard Performance
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Unlock superior online experiences with our standard performance solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 24/7/365 Support
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva provides reliable 24/7 support for your hosting needs, ensuring assistance whenever you require help."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Free Email
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva offers complimentary email services, empowering your online communication with reliable and secure free email solutions."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Bandwidth
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva provides unlimited bandwidth, ensuring seamless data transfer for your website's optimal performance and user experience."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 100 GB SSD Storage
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Elevate your online presence with Cleva, offering unlimited bandwidth for your domain, ensuring optimal performance and seamless data flow."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Free SSL
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Secure your website with Cleva's unlimited free SSL certificates, ensuring encrypted and safe online transactions for your users."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 99.9% Uptime Guarantee
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva guarantees 99% uptime, ensuring your website is consistently available and reliable for visitors around the clock."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Web Application Firewall
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Enhance your website's security with Cleva's Web Application Firewall, protecting against online threats and ensuring a safe online environment."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-trigered">
                          <span className="text">
                            More Features <i className="fa-sharp fa-regular fa-chevron-down" />
                          </span>
                        </li>
                      </ul>
                      <ul className="card-plan__feature--list more__feature">
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 100 GB SSD Storage
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva offers generous hosting with 100GB SSD storage, providing ample space for your data and ensuring high-performance storage solutions."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Free SSL
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Secure your website with Cleva's unlimited free SSL certificates, ensuring encrypted and safe online transactions for your users."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 99.9% Uptime Guarantee
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva guarantees 99% uptime, ensuring your website is consistently available and reliable for visitors around the clock."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Web Application Firewall
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Enhance your website's security with Cleva's Web Application Firewall, protecting against online threats and ensuring a safe online environment."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-trigered">
                          <span className="text">
                            See less Features <i className="fa-sharp fa-regular fa-chevron-up" />
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                {/* single card end */}
              </div>
            </div>
            {/* PRICING PLAN */}
            <div className="price__content" id="yearly">
              <div className="row g-30 yearly">
                {/* single card */}
                <div className="col-lg-3 col-md-6 col-sm-6">
                  <div className="card-plan">
                    <div className="card-plan__package">
                      <div className="icon">
                        <img src="/assets/images/pricing/basic.svg" height="30" width="30" alt="" />
                      </div>
                      <h4 className="package__name">Cloud Starter</h4>
                    </div>
                    <p className="card-plan__desc">Everything need to your website</p>
                    <div className="card-plan__offer">
                      <span className="past-price">
                        <span rt-currency-symbol="">$</span>
                        <span rt-price="">36.63</span>
                      </span>{" "}
                      <span className="offer-given">Save 60%</span>
                    </div>
                    <h5 className="card-plan__price">
                      <sup rt-currency-symbol="">$</sup> <span rt-price="">18.63</span> <sub>/ month</sub>
                    </h5>
                    <div className="card-plan__cartbtn">
                      <a href="#">add to cart</a>
                    </div>
                    <p className="card-plan__renew-price">
                      <span rt-currency-symbol="">$</span> <span rt-price="">79.99</span> /mo when you renew
                    </p>
                    <div className="card-plan__feature">
                      <ul className="card-plan__feature--list">
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 1 Website
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Explore, discover, and learn on our innovative and informative website."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Standard Performance
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Unlock superior online experiences with our standard performance solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 24/7/365 Support
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva provides reliable 24/7 support for your hosting needs, ensuring assistance whenever you require help."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> Free Email
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva offers complimentary email services, empowering your online communication with reliable and secure free email solutions."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> Unlimited Bandwidth
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva provides unlimited bandwidth, ensuring seamless data transfer for your website's optimal performance and user experience."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> 100 GB SSD Storage
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Elevate your online presence with Cleva, offering unlimited bandwidth for your domain, ensuring optimal performance and seamless data flow."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Free SSL
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Secure your website with Cleva's unlimited free SSL certificates, ensuring encrypted and safe online transactions for your users."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 99.9% Uptime Guarantee
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva guarantees 99% uptime, ensuring your website is consistently available and reliable for visitors around the clock."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> Web Application Firewall
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Enhance your website's security with Cleva's Web Application Firewall, protecting against online threats and ensuring a safe online environment."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-trigered">
                          <span className="text">
                            More Features <i className="fa-sharp fa-regular fa-chevron-down" />
                          </span>
                        </li>
                      </ul>
                      <ul className="card-plan__feature--list more__feature">
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 100 GB SSD Storage
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva offers generous hosting with 100GB SSD storage, providing ample space for your data and ensuring high-performance storage solutions."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Free SSL
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Secure your website with Cleva's unlimited free SSL certificates, ensuring encrypted and safe online transactions for your users."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 99.9% Uptime Guarantee
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva guarantees 99% uptime, ensuring your website is consistently available and reliable for visitors around the clock."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> Web Application Firewall
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Enhance your website's security with Cleva's Web Application Firewall, protecting against online threats and ensuring a safe online environment."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-trigered">
                          <span className="text">
                            See less Features <i className="fa-sharp fa-regular fa-chevron-up" />
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                {/* single card end */} {/* single card */}
                <div className="col-lg-3 col-md-6 col-sm-6">
                  <div className="card-plan">
                    <div className="card-plan__package">
                      <div className="icon">
                        <img src="/assets/images/pricing/premium.svg" height="30" width="30" alt="" />
                      </div>
                      <h4 className="package__name">Cloud Growth</h4>
                    </div>
                    <p className="card-plan__desc">Level-up more power features</p>
                    <div className="card-plan__offer">
                      <span className="past-price">
                        <span rt-currency-symbol="">$</span> <span rt-price="">191.63</span>
                      </span>{" "}
                      <span className="offer-given">Save 60%</span>
                    </div>
                    <h5 className="card-plan__price">
                      <sup rt-currency-symbol="">$</sup> <span rt-price="">76.63</span> <sub>/ month</sub>
                    </h5>
                    <div className="card-plan__cartbtn">
                      <a href="#">add to cart</a>
                    </div>
                    <p className="card-plan__renew-price">
                      <span rt-currency-symbol="">$</span> <span rt-price="">151.99</span> /mo when you renew
                    </p>
                    <div className="card-plan__feature">
                      <ul className="card-plan__feature--list">
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 1 Website
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Explore, discover, and learn on our innovative and informative website."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Standard Performance
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Unlock superior online experiences with our standard performance solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 24/7/365 Support
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva provides reliable 24/7 support for your hosting needs, ensuring assistance whenever you require help."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> Free Email
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva offers complimentary email services, empowering your online communication with reliable and secure free email solutions."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> Unlimited Bandwidth
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva provides unlimited bandwidth, ensuring seamless data transfer for your website's optimal performance and user experience."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> 100 GB SSD Storage
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Elevate your online presence with Cleva, offering unlimited bandwidth for your domain, ensuring optimal performance and seamless data flow."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Free SSL
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Secure your website with Cleva's unlimited free SSL certificates, ensuring encrypted and safe online transactions for your users."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 99.9% Uptime Guarantee
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva guarantees 99% uptime, ensuring your website is consistently available and reliable for visitors around the clock."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Web Application Firewall
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Enhance your website's security with Cleva's Web Application Firewall, protecting against online threats and ensuring a safe online environment."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-trigered">
                          <span className="text">
                            More Features <i className="fa-sharp fa-regular fa-chevron-down" />
                          </span>
                        </li>
                      </ul>
                      <ul className="card-plan__feature--list more__feature">
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 100 GB SSD Storage
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva offers generous hosting with 100GB SSD storage, providing ample space for your data and ensuring high-performance storage solutions."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Free SSL
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Secure your website with Cleva's unlimited free SSL certificates, ensuring encrypted and safe online transactions for your users."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 99.9% Uptime Guarantee
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva guarantees 99% uptime, ensuring your website is consistently available and reliable for visitors around the clock."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> Web Application Firewall
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Enhance your website's security with Cleva's Web Application Firewall, protecting against online threats and ensuring a safe online environment."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-trigered">
                          <span className="text">
                            See less Features <i className="fa-sharp fa-regular fa-chevron-up" />
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                {/* single card end */} {/* single card */}
                <div className="col-lg-3 col-md-6 col-sm-6">
                  <div className="card-plan active">
                    <div className="popular-tag">most popular</div>
                    <div className="card-plan__package">
                      <div className="icon">
                        <img src="/assets/images/pricing/business.svg" height="30" width="30" alt="" />
                      </div>
                      <h4 className="package__name">Cloud Business</h4>
                    </div>
                    <p className="card-plan__desc">Everything need to your website</p>
                    <div className="card-plan__offer">
                      <span className="past-price">
                        <span rt-currency-symbol="">$</span>
                        <span rt-price="">233.63</span>
                      </span>{" "}
                      <span className="offer-given">Save 60%</span>
                    </div>
                    <h5 className="card-plan__price">
                      <sup rt-currency-symbol="">$</sup> <span rt-price="">103.63</span> <sub>/ month</sub>
                    </h5>
                    <div className="card-plan__cartbtn">
                      <a href="#">add to cart</a>
                    </div>
                    <p className="card-plan__renew-price">
                      <span rt-currency-symbol="">$</span> <span rt-price="">239.99</span> /mo when you renew
                    </p>
                    <div className="card-plan__feature">
                      <ul className="card-plan__feature--list">
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 1 Website
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Explore, discover, and learn on our innovative and informative website."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Standard Performance
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Unlock superior online experiences with our standard performance solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 24/7/365 Support
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva provides reliable 24/7 support for your hosting needs, ensuring assistance whenever you require help."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> Free Email
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva offers complimentary email services, empowering your online communication with reliable and secure free email solutions."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> Unlimited Bandwidth
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva provides unlimited bandwidth, ensuring seamless data transfer for your website's optimal performance and user experience."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 100 GB SSD Storage
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Elevate your online presence with Cleva, offering unlimited bandwidth for your domain, ensuring optimal performance and seamless data flow."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Free SSL
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Secure your website with Cleva's unlimited free SSL certificates, ensuring encrypted and safe online transactions for your users."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 99.9% Uptime Guarantee
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva guarantees 99% uptime, ensuring your website is consistently available and reliable for visitors around the clock."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Web Application Firewall
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Enhance your website's security with Cleva's Web Application Firewall, protecting against online threats and ensuring a safe online environment."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-trigered">
                          <span className="text">
                            More Features <i className="fa-sharp fa-regular fa-chevron-down" />
                          </span>
                        </li>
                      </ul>
                      <ul className="card-plan__feature--list more__feature">
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 100 GB SSD Storage
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva offers generous hosting with 100GB SSD storage, providing ample space for your data and ensuring high-performance storage solutions."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Free SSL
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Secure your website with Cleva's unlimited free SSL certificates, ensuring encrypted and safe online transactions for your users."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 99.9% Uptime Guarantee
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva guarantees 99% uptime, ensuring your website is consistently available and reliable for visitors around the clock."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-xmark" /> Web Application Firewall
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Enhance your website's security with Cleva's Web Application Firewall, protecting against online threats and ensuring a safe online environment."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-trigered">
                          <span className="text">
                            See less Features <i className="fa-sharp fa-regular fa-chevron-up" />
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                {/* single card end */} {/* single card */}
                <div className="col-lg-3 col-md-6 col-sm-6">
                  <div className="card-plan ">
                    <div className="card-plan__package">
                      <div className="icon">
                        <img src="/assets/images/pricing/cloud.svg" height="30" width="30" alt="" />
                      </div>
                      <h4 className="package__name">Cloud Enterprise</h4>
                    </div>
                    <p className="card-plan__desc">Everything need to your website</p>
                    <div className="card-plan__offer">
                      <span className="past-price">
                        <span rt-currency-symbol="">$</span>
                        <span rt-price="">339.63</span>
                      </span>{" "}
                      <span className="offer-given">Save 60%</span>
                    </div>
                    <h5 className="card-plan__price">
                      <sup rt-currency-symbol="">$</sup> <span rt-price="">169.63</span> <sub>/ month</sub>
                    </h5>
                    <div className="card-plan__cartbtn">
                      <a href="#">add to cart</a>
                    </div>
                    <p className="card-plan__renew-price">
                      <span rt-currency-symbol="">$</span> <span rt-price="">399.99</span> /mo when you renew
                    </p>
                    <div className="card-plan__feature">
                      <ul className="card-plan__feature--list">
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 1 Website
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Explore, discover, and learn on our innovative and informative website."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Standard Performance
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Unlock superior online experiences with our standard performance solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 24/7/365 Support
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva provides reliable 24/7 support for your hosting needs, ensuring assistance whenever you require help."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Free Email
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva offers complimentary email services, empowering your online communication with reliable and secure free email solutions."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Bandwidth
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva provides unlimited bandwidth, ensuring seamless data transfer for your website's optimal performance and user experience."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 100 GB SSD Storage
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Elevate your online presence with Cleva, offering unlimited bandwidth for your domain, ensuring optimal performance and seamless data flow."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Free SSL
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Secure your website with Cleva's unlimited free SSL certificates, ensuring encrypted and safe online transactions for your users."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 99.9% Uptime Guarantee
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva guarantees 99% uptime, ensuring your website is consistently available and reliable for visitors around the clock."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Web Application Firewall
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Enhance your website's security with Cleva's Web Application Firewall, protecting against online threats and ensuring a safe online environment."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-trigered">
                          <span className="text">
                            More Features <i className="fa-sharp fa-regular fa-chevron-down" />
                          </span>
                        </li>
                      </ul>
                      <ul className="card-plan__feature--list more__feature">
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 100 GB SSD Storage
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva offers generous hosting with 100GB SSD storage, providing ample space for your data and ensuring high-performance storage solutions."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Free SSL
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Secure your website with Cleva's unlimited free SSL certificates, ensuring encrypted and safe online transactions for your users."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 99.9% Uptime Guarantee
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Cleva guarantees 99% uptime, ensuring your website is consistently available and reliable for visitors around the clock."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-item">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Web Application Firewall
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            data-bs-original-title="Enhance your website's security with Cleva's Web Application Firewall, protecting against online threats and ensuring a safe online environment."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </li>
                        <li className="card-plan__feature--list-trigered">
                          <span className="text">
                            See less Features <i className="fa-sharp fa-regular fa-chevron-up" />
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                {/* single card end */}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* PRICING PLAN START END */} {/* SUPPORT FEATURE */}
      <div className="rts-support-feature section__padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-5 col-xl-6">
              <div className="support-feature-image">
                <img src="/assets/images/feature/support__feature.png" width="645" height="477" alt="" />
              </div>
            </div>
            <div className="col-xl-6 col-lg-7">
              <div className="support-feature__content">
                <h2 className="title" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                  Advanced Priority Support
                </h2>
                <p className="description" data-sal="slide-down" data-sal-delay="200" data-sal-duration="800">
                  Cloud issues reported on chat or ticket are assigned with priority to our most experienced support
                  agents available.
                </p>
                <div className="priority-content" data-sal="slide-down" data-sal-delay="300" data-sal-duration="800">
                  <div className="single-priority">
                    <div className="icon">
                      <img src="/assets/images/feature/cloud/p-1.svg" alt="" />
                    </div>
                    <div className="content">
                      <h5>Advanced expertise</h5>
                      <p className="mb-0">By our best agents</p>
                    </div>
                  </div>
                  <div className="single-priority">
                    <div className="icon">
                      <img src="/assets/images/feature/cloud/speed-meter.svg" alt="" />
                    </div>
                    <div className="content">
                      <h5>Advanced expertise</h5>
                      <p className="mb-0">By our best agents</p>
                    </div>
                  </div>
                  <div className="single-priority">
                    <div className="icon">
                      <img src="/assets/images/feature/cloud/p-2.svg" alt="" />
                    </div>
                    <div className="content">
                      <h5>Amazingly Fast</h5>
                      <p className="mb-0">By our best agents</p>
                    </div>
                  </div>
                  <div className="single-priority">
                    <div className="icon">
                      <img src="/assets/images/feature/cloud/rated.svg" alt="" />
                    </div>
                    <div className="content">
                      <h5>Highly rated</h5>
                      <p className="mb-0">By our best agents</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* SUPPORT FEATURE END */} {/* CLEVA CLIENT FEEDBACK AREA */}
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
                        Scaling up during traffic spikes used to mean downtime. On Cleva's cloud plan we just add
                        resources and keep going.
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
                        Deploying to Cleva's cloud servers is the fastest setup I've had with any host — SSH access
                        within minutes.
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
                        Auto-scaling actually works as advertised. We haven't touched a config file since we set it up.
                      </p>
                      <div className="feedback-card__single--author">
                        <div className="author">
                          <img src="/assets/images/author/author__three.png" height="50" width="50" alt="" />
                        </div>
                        <div className="author__meta">
                          <h6>Ashique Mahmud</h6>
                          <span>DevOps Engineer</span>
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
                        Our store stayed up through Black Friday traffic for the first time ever after moving to Cleva's
                        cloud hosting.
                      </p>
                      <div className="feedback-card__single--author">
                        <div className="author">
                          <img src="/assets/images/author/author__four.png" height="50" width="50" alt="" />
                        </div>
                        <div className="author__meta">
                          <h6>Samira Khan</h6>
                          <span>Store Owner</span>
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
      {/* CLEVA CLIENT FEEDBACK AREA END */} {/* SHARED HOSTING FAQ */}
      <div className="rts-hosting-faq section__padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="rts-section text-center">
                <h2
                  className="rts-section__title mb-0"
                  data-sal="slide-down"
                  data-sal-delay="200"
                  data-sal-duration="800"
                >
                  Frequently asked questions
                </h2>
              </div>
              <div className="rts-faq__accordion">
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
                        How is cloud hosting different from a regular VPS?
                      </h4>
                    </div>
                    <div
                      id="item__one"
                      className="accordion-collapse collapse collapse show"
                      aria-labelledby="first"
                      data-bs-parent="#rts-accordion"
                    >
                      <div className="accordion-body">
                        Cloud hosting runs across a cluster of servers instead of one physical machine, so resources can
                        scale up instantly and your site stays online even if a single server has an issue.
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
                        Can I scale resources up or down as traffic changes?
                      </h4>
                    </div>
                    <div
                      id="item__two"
                      className="accordion-collapse collapse"
                      aria-labelledby="two"
                      data-bs-parent="#rts-accordion"
                    >
                      <div className="accordion-body">
                        Yes, you can resize your cloud server's CPU, RAM and storage from your dashboard in seconds,
                        without rebuilding your server.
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
                        Is my data replicated for reliability?
                      </h4>
                    </div>
                    <div
                      id="item__three"
                      className="accordion-collapse collapse"
                      aria-labelledby="three"
                      data-bs-parent="#rts-accordion"
                    >
                      <div className="accordion-body">
                        Yes, your storage is backed by redundant, replicated infrastructure so a single hardware failure
                        won't take your site down.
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
                        Can I run multiple applications on one cloud plan?
                      </h4>
                    </div>
                    <div
                      id="item__four"
                      className="accordion-collapse collapse"
                      aria-labelledby="four"
                      data-bs-parent="#rts-accordion"
                    >
                      <div className="accordion-body">
                        Yes, each cloud plan gives you a full virtual server, so you can host multiple sites, apps or
                        services side by side.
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
                        What kind of uptime can I expect?
                      </h4>
                    </div>
                    <div
                      id="item__five"
                      className="accordion-collapse collapse"
                      aria-labelledby="five"
                      data-bs-parent="#rts-accordion"
                    >
                      <div className="accordion-body">
                        Our cloud infrastructure is backed by a 99.99% uptime guarantee, with automatic failover across
                        the underlying server cluster.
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
                <h4 data-sal="slide-down" data-sal-delay="300" data-sal-duration="800">
                  Need help? We're always here for you.
                </h4>
              </div>
              <div className="cta-btn">
                <a href="#" className="contact__us rts-btn rts-btn-secondary">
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
