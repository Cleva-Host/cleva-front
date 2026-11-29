import type { Metadata } from "next";
import { BodyClass } from "@/components/layout/BodyClass";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Reseller Hosting - Cleva",
  description: "Your Ultimate Solution for Web Hosting, Domains, and Reseller Services",
  path: "/reseller-hosting",
});

export default function ResellerHostingPage() {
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
              <div className="rts-hosting-banner rts-hosting-banner__content resell__banner">
                <span className="starting__price" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                  Reseller Hosting
                </span>
                <h1 className="banner-title" data-sal="slide-down" data-sal-delay="200" data-sal-duration="800">
                  Start Your Own Hosting Business
                </h1>
                <p className="slogan" data-sal="slide-down" data-sal-delay="300" data-sal-duration="800">
                  100% white-label hosting for web designers, agencies &amp; entrepreneurs.
                </p>
                <div className="hosting-action" data-sal="slide-down" data-sal-delay="400" data-sal-duration="800">
                  <a href="/pricing" className="btn__two secondary__bg secondary__color">
                    View Plans <i className="fa-regular fa-arrow-right" />
                  </a>{" "}
                  <a href="#" className="btn__white">
                    Starting @ $14.99/mo
                  </a>
                </div>
              </div>
              <div className="rts-hosting-banner__image reseller-banner__image">
                <img src="/assets/images/banner/banner__resell__image.svg" alt="" />{" "}
                <img className="shape-image one" src="/assets/images/banner/banner__resell__image-sm1.svg" alt="" />{" "}
                <img className="shape-image two" src="/assets/images/banner/banner__resell__image-sm2.svg" alt="" />{" "}
                <img
                  className="shape-image three pulsing"
                  src="/assets/images/banner/banner__resell__image-sm3.svg"
                  alt=""
                />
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
      {/* ABOUT RESELLER HOSTING END */} {/* PRICING PLAN START */}
      <div className="rts-pricing-plan alice__blue section__padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="rts-section  text-center">
              <h2 className="rts-section__title" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                Choose Your Reseller Plan
              </h2>
              <p
                className="rts-section__description w-450"
                data-sal="slide-down"
                data-sal-delay="200"
                data-sal-duration="800"
              >
                Every plan includes free domains for a year and full white-label branding.
              </p>
            </div>
          </div>
          <div className="row">
            <div className="row justify-content-center">
              <div className="col-lg-3 col-md-5">
                <div className="rts-pricing-plan__tab plan__tab">
                  <div className="tab__button">
                    <div className="tab__button__item">
                      <button className="active tab__price text-white" data-tab="monthly">
                        monthly
                      </button>{" "}
                      <button className="tab__price text-white" data-tab="yearly">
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
                      <h4 className="package__name">Bronze</h4>
                    </div>
                    <p className="card-plan__desc">50GB disk, 300GB bandwidth, 15 accounts</p>
                    <div className="card-plan__offer">
                      <span className="past-price">
                        <span rt-currency-symbol="">$</span>
                        <span rt-price="">24.99</span>
                      </span>{" "}
                      <span className="offer-given">Save 60%</span>
                    </div>
                    <h5 className="card-plan__price">
                      <sup rt-currency-symbol="">$</sup> <span rt-price="">14.99</span>
                      <sub>/ month</sub>
                    </h5>
                    <div className="card-plan__cartbtn">
                      <a href="#">add to cart</a>
                    </div>
                    <p className="card-plan__renew-price">
                      <span rt-currency-symbol="">$</span> <span rt-price="">14.99</span> /mo when you renew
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
                      <h4 className="package__name">Silver</h4>
                    </div>
                    <p className="card-plan__desc">75GB disk, 750GB bandwidth, 25 accounts</p>
                    <div className="card-plan__offer">
                      <span className="past-price">
                        <span rt-currency-symbol="">$</span>
                        <span rt-price="">39.99</span>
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
                      <h4 className="package__name">Steel</h4>
                    </div>
                    <p className="card-plan__desc">100GB disk, unlimited bandwidth, 40 accounts</p>
                    <div className="card-plan__offer">
                      <span className="past-price">
                        <span rt-currency-symbol="">$</span>
                        <span rt-price="">59.99</span>
                      </span>{" "}
                      <span className="offer-given">Save 60%</span>
                    </div>
                    <h5 className="card-plan__price">
                      <sup rt-currency-symbol="">$</sup> <span rt-price="">34.99</span> <sub>/ month</sub>
                    </h5>
                    <div className="card-plan__cartbtn">
                      <a href="#">add to cart</a>
                    </div>
                    <p className="card-plan__renew-price">
                      <span rt-currency-symbol="">$</span> <span rt-price="">34.99</span> /mo when you renew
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
                      <h4 className="package__name">Gold</h4>
                    </div>
                    <p className="card-plan__desc">150GB disk, unlimited bandwidth, 65 accounts</p>
                    <div className="card-plan__offer">
                      <span className="past-price">
                        <span rt-currency-symbol="">$</span>
                        <span rt-price="">84.99</span>
                      </span>{" "}
                      <span className="offer-given">Save 60%</span>
                    </div>
                    <h5 className="card-plan__price">
                      <sup rt-currency-symbol="">$</sup> <span rt-price="">49.99</span> <sub>/ month</sub>
                    </h5>
                    <div className="card-plan__cartbtn">
                      <a href="#">add to cart</a>
                    </div>
                    <p className="card-plan__renew-price">
                      <span rt-currency-symbol="">$</span> <span rt-price="">49.99</span> /mo when you renew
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
                      <h4 className="package__name">Bronze</h4>
                    </div>
                    <p className="card-plan__desc">Everything need to your website</p>
                    <div className="card-plan__offer">
                      <span className="past-price">
                        <span>$</span>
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
                      <span rt-currency-symbol="">$</span> <span rt-price="">79.99</span> /year when you renew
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
                      <h4 className="package__name">Silver</h4>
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
                      <span rt-currency-symbol="">$</span> <span rt-price="">151.99</span> /year when you renew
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
                      <h4 className="package__name">Steel</h4>
                    </div>
                    <p className="card-plan__desc">Everything need to your website</p>
                    <div className="card-plan__offer">
                      <span className="past-price">
                        <span>$</span>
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
                      <h4 className="package__name">Gold</h4>
                    </div>
                    <p className="card-plan__desc">Everything need to your website</p>
                    <div className="card-plan__offer">
                      <span className="past-price">
                        <span>$</span>
                        <span>339.63</span>
                      </span>{" "}
                      <span className="offer-given">Save 60%</span>
                    </div>
                    <h5 className="card-plan__price">
                      <sup rt-currency-symbol="">$</sup> <span>169.63</span> <sub>/ month</sub>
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
          <div className="view-plan-btn">
            <a href="/pricing" className="btn long-btn">
              view all plan
            </a>
          </div>
        </div>
      </div>
      {/* PRICING PLAN START END */} {/* CLOUD FEATURE */}
      <section className="rts-cloud-feature section__padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <div className="rts-section">
                <h2 className="title mb-0" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                  Reseller Hosting Features
                </h2>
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
                <h4 className="title">Easy Hosting Management</h4>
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
                  <img src="/assets/images/feature/cloud/billing.svg" height="50" width="60" alt="" />
                </div>
                <h4 className="title">Automated Billing Software</h4>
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
                  <img src="/assets/images/feature/cloud/moneybag.svg" height="50" width="60" alt="" />
                </div>
                <h4 className="title">Money Back Guarantee</h4>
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
              data-sal-delay="200"
              data-sal-duration="800"
            >
              <div className="cloud-feature">
                <div className="icon">
                  <img src="/assets/images/feature/cloud/speed-meter.svg" height="50" width="60" alt="" />
                </div>
                <h4 className="title">LiteSpeed Web</h4>
                <p className="description">
                  If your site has outgrown the shared hosting solutions it’s time to move to the cloud.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CLOUD FEATURE END */} {/* CLEVA CLIENT FEEDBACK AREA */}
      <div className="rts-client-feedback section__padding">
        <div className="container">
          <div className="row">
            <div className="rts-section text-center">
              <h2 className="rts-section__title" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                Our Client Feedback
              </h2>
              <p
                className="rts-section__description w-450"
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
                        Reselling Cleva's hosting let us launch a hosting brand of our own without building any
                        infrastructure.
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
                        WHM access gives me full control over each client account, and provisioning a new one takes
                        seconds.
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
                        Margins on the reseller plans are generous enough that hosting is now a real revenue line for
                        us, not just a favor for clients.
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
                        Our clients think we run our own servers. Cleva's white-label reseller panel makes that illusion
                        effortless.
                      </p>
                      <div className="feedback-card__single--author">
                        <div className="author">
                          <img src="/assets/images/author/author__four.png" height="50" width="50" alt="" />
                        </div>
                        <div className="author__meta">
                          <h6>Samira Khan</h6>
                          <span>Agency Owner</span>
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
                        Do my clients know Cleva is behind the hosting?
                      </h4>
                    </div>
                    <div
                      id="item__one"
                      className="accordion-collapse collapse collapse show"
                      aria-labelledby="first"
                      data-bs-parent="#rts-accordion"
                    >
                      <div className="accordion-body">
                        No. Reseller hosting is 100% white-label — your brand is what your clients see everywhere, from
                        the control panel to support emails. Cleva stays invisible.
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
                        Do I need technical skills to run a reseller business?
                      </h4>
                    </div>
                    <div
                      id="item__two"
                      className="accordion-collapse collapse"
                      aria-labelledby="two"
                      data-bs-parent="#rts-accordion"
                    >
                      <div className="accordion-body">
                        No deep technical background is required. Our reseller control panel makes it simple to create
                        and manage client accounts, billing, and packages from day one.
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
                        Can I set my own prices for my clients?
                      </h4>
                    </div>
                    <div
                      id="item__three"
                      className="accordion-collapse collapse"
                      aria-labelledby="three"
                      data-bs-parent="#rts-accordion"
                    >
                      <div className="accordion-body">
                        Yes, you have full control over your own packages and pricing — what you charge your clients is
                        entirely up to you.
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
                        Can I upgrade my reseller plan as I grow?
                      </h4>
                    </div>
                    <div
                      id="item__four"
                      className="accordion-collapse collapse"
                      aria-labelledby="four"
                      data-bs-parent="#rts-accordion"
                    >
                      <div className="accordion-body">
                        Yes, you can move up to a higher tier at any time as your client base grows, with no
                        interruption to your existing accounts.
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
                        Do reseller plans include free domains?
                      </h4>
                    </div>
                    <div
                      id="item__five"
                      className="accordion-collapse collapse"
                      aria-labelledby="five"
                      data-bs-parent="#rts-accordion"
                    >
                      <div className="accordion-body">
                        Yes, every reseller plan includes free domains for the first year, which you can allocate to
                        your own clients.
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
