import type { Metadata } from "next";
import { BodyClass } from "@/components/layout/BodyClass";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Pricing Comparison - Cleva",
  description: "Your Ultimate Solution for Web Hosting, Domains, and Reseller Services",
  path: "/pricing-three",
});

export default function PricingThreePage() {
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
                    Comparison Pricing
                  </span>
                  <h1 className="banner-title" data-sal="slide-down" data-sal-delay="200" data-sal-duration="800">
                    Compare Cleva Dedicated Hosting Plans
                  </h1>
                  <div className="feature mb-0" data-sal="slide-down" data-sal-delay="300" data-sal-duration="800">
                    <ul className="feature__list">
                      <li className="feature__item">24/7 Customer Support</li>
                      <li className="feature__item">Free Domain</li>
                      <li className="feature__item">Free Website Migration</li>
                    </ul>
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
      {/* shared hosting banner end */} {/* PRICING PLAN START */}
      <div className="rts-pricing-plan alice__blue section__padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="rts-section text-center">
              <h2 className="rts-section__title" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                Choose Hosting Plan
              </h2>
              <p
                className="rts-section__description w-450 "
                data-sal="slide-down"
                data-sal-delay="300"
                data-sal-duration="800"
              >
                Globally incubate next-generation e-services via state of the art technology.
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
                <div className="rts-pricing-plan__tab color-primary">
                  <div className="tab__button">
                    <div className="tab__button__item">
                      <button className="tab__btn active" data-tab="monthly">
                        monthly
                      </button>{" "}
                      <button className="tab__btn" data-tab="yearly">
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
            <div className="tab__content open" id="monthly">
              <div className="row g-30 monthly">
                {/* single card */}
                <div className="col-lg-3 col-md-6 col-sm-6">
                  <div className="card-plan">
                    <div className="card-plan__package">
                      <div className="icon">
                        <img src="/assets/images/pricing/basic.svg" height="30" width="30" alt="" />
                      </div>
                      <h4 className="package__name">Basic</h4>
                    </div>
                    <p className="card-plan__desc">Everything need to your website</p>
                    <div className="card-plan__offer">
                      <span className="past-price">
                        <span rt-currency-symbol="">$</span>
                        <span rt-price="">6.63</span>
                      </span>{" "}
                      <span className="offer-given">Save 60%</span>
                    </div>
                    <h5 className="card-plan__price">
                      <sup rt-currency-symbol="">$</sup> <span rt-price="">3.63</span>
                      <sub>/ month</sub>
                    </h5>
                    <div className="card-plan__cartbtn">
                      <a href="#">add to cart</a>
                    </div>
                    <p className="card-plan__renew-price">
                      <span rt-currency-symbol="">$</span> <span rt-price="">6.99</span> /mo when you renew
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
                      <h4 className="package__name">Premium</h4>
                    </div>
                    <p className="card-plan__desc">Level-up more power features</p>
                    <div className="card-plan__offer">
                      <span className="past-price">
                        <span rt-currency-symbol="">$</span>
                        <span rt-price="">121.63</span>
                      </span>{" "}
                      <span className="offer-given">Save 60%</span>
                    </div>
                    <h5 className="card-plan__price">
                      <sup rt-currency-symbol="">$</sup> <span rt-price="">63.63</span> <sub>/ month</sub>
                    </h5>
                    <div className="card-plan__cartbtn">
                      <a href="#">add to cart</a>
                    </div>
                    <p className="card-plan__renew-price">
                      <span rt-currency-symbol="">$</span> <span rt-price="">6.99</span> /mo when you renew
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
                      <h4 className="package__name">Business</h4>
                    </div>
                    <p className="card-plan__desc">Everything need to your website</p>
                    <div className="card-plan__offer">
                      <span className="past-price">
                        <span rt-currency-symbol="">$</span>
                        <span rt-price="">8.63</span>
                      </span>{" "}
                      <span className="offer-given">Save 60%</span>
                    </div>
                    <h5 className="card-plan__price">
                      <sup rt-currency-symbol="">$</sup> <span rt-price="">4.63</span> <sub>/ month</sub>
                    </h5>
                    <div className="card-plan__cartbtn">
                      <a href="#">add to cart</a>
                    </div>
                    <p className="card-plan__renew-price">
                      <span rt-currency-symbol="">$</span> <span rt-price="">6.99</span> /mo when you renew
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
                      <h4 className="package__name">Cloud Startup</h4>
                    </div>
                    <p className="card-plan__desc">Everything need to your website</p>
                    <div className="card-plan__offer">
                      <span className="past-price">
                        <span rt-currency-symbol="">$</span>
                        <span rt-price="">26.63</span>
                      </span>{" "}
                      <span className="offer-given">Save 60%</span>
                    </div>
                    <h5 className="card-plan__price">
                      <sup rt-currency-symbol="">$</sup> <span rt-price="">13.63</span> <sub>/ month</sub>
                    </h5>
                    <div className="card-plan__cartbtn">
                      <a href="#">add to cart</a>
                    </div>
                    <p className="card-plan__renew-price">
                      <span rt-currency-symbol="">$</span> <span rt-price="">6.99</span> /mo when you renew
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
            <div className="tab__content" id="yearly">
              <div className="row g-30 yearly">
                {/* single card */}
                <div className="col-lg-3 col-md-6 col-sm-6">
                  <div className="card-plan">
                    <div className="card-plan__package">
                      <div className="icon">
                        <img src="/assets/images/pricing/basic.svg" height="30" width="30" alt="" />
                      </div>
                      <h4 className="package__name">Basic</h4>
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
                      <h4 className="package__name">Premium</h4>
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
                      <h4 className="package__name">Business</h4>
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
                      <h4 className="package__name">Cloud Startup</h4>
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
      {/* PRICING PLAN START END */} {/* SHARED HOSTING FAQ */}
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
                <span>Need help choosing a plan?</span>
                <h4>Need help? We're always here for you.</h4>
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
