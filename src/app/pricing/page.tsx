import type { Metadata } from "next";
import { BodyClass } from "@/components/layout/BodyClass";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Pricing Plans - Cleva",
  description: "Your Ultimate Solution for Web Hosting, Domains, and Reseller Services",
  path: "/pricing",
});

export default function PricingPage() {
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
                    Compare Cleva Hosting Plans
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
      <div className="rts-pricing-plan pricing-comparison alice__blue section__padding">
        <div className="container">
          <div className="row">
            <div className="row justify-content-center">
              <h4 className="title fw-bold mb--25">Feature</h4>
              <div className="rts-pricing-plan__tab pricing__tab">
                <div className="tab__button">
                  <div className="tab__button__item">
                    <button className="active tab__btn" data-tab="monthly">
                      monthly
                    </button>{" "}
                    <button className="tab__btn" data-tab="yearly">
                      yearly
                    </button>
                  </div>
                </div>
                <div className="discount">
                  <p>20% save</p>
                </div>
              </div>
            </div>
            {/* PRICING PLAN */}
            <div className="col-lg-12">
              <div className="tab__content  open" id="monthly">
                <table className="table table-hover table-responsive">
                  <thead className="heading__bg">
                    <tr>
                      <th className="cell">Value</th>
                      <th className="cell">Core</th>
                      <th className="cell">RAM</th>
                      <th className="cell">Storage</th>
                      <th className="cell">Monthly Price</th>
                      <th className="cell" />
                    </tr>
                  </thead>
                  <tbody className="table__content">
                    <tr>
                      <td className="package">Standard 4</td>
                      <td className="process">Intel Xeon 4-Core 8-Thread</td>
                      <td className="ram">4 GB</td>
                      <td className="storage">1 TB HDD</td>
                      <td className="price">
                        <span rt-currency-symbol="">$</span>
                        <span rt-price="">99.00</span> /mo
                      </td>
                      <td>
                        <div className="btn__two primary__btn">sign up</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="package">Standard 4</td>
                      <td className="process">Intel Xeon 4-Core 8-Thread</td>
                      <td className="ram">8 GB</td>
                      <td className="storage">1 TB HDD</td>
                      <td className="price">
                        <span rt-currency-symbol="">$</span>
                        <span rt-price="">199.00</span>
                        /mo
                      </td>
                      <td>
                        <div className="btn__two primary__btn">sign up</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="package">Standard 8</td>
                      <td className="process">Intel Xeon 4-Core 8-Thread</td>
                      <td className="ram">16 GB</td>
                      <td className="storage">1 TB HDD</td>
                      <td className="price">
                        <span rt-currency-symbol="">$</span>
                        <span rt-price="">299.00</span>
                        /mo
                      </td>
                      <td>
                        <div className="btn__two primary__btn">sign up</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="package">Standard 16</td>
                      <td className="process">Intel Xeon 12-Core 24-Thread</td>
                      <td className="ram">16 GB</td>
                      <td className="storage">2 TB HDD</td>
                      <td className="price">
                        <span rt-currency-symbol="">$</span>
                        <span rt-price="">399.00</span>
                        /mo
                      </td>
                      <td>
                        <div className="btn__two primary__btn">sign up</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="package">Enhanced 32</td>
                      <td className="process">Intel Xeon 12-Core 24-Thread</td>
                      <td className="ram">32 GB</td>
                      <td className="storage">2 TB HDD</td>
                      <td className="price">
                        <span rt-currency-symbol="">$</span>
                        <span rt-price="">499.00</span>
                        /mo
                      </td>
                      <td>
                        <div className="btn__two primary__btn">sign up</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="package">Enhanced 64</td>
                      <td className="process">Intel Xeon 12-Core 24-Thread</td>
                      <td className="ram">64 GB</td>
                      <td className="storage">2 TB HDD</td>
                      <td className="price">
                        <span rt-currency-symbol="">$</span>
                        <span rt-price="">599.00</span>
                        /mo
                      </td>
                      <td>
                        <div className="btn__two primary__btn">sign up</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="package">Enhanced SSD 16</td>
                      <td className="process">Intel Xeon 12-Core 24-Thread</td>
                      <td className="ram">16 GB</td>
                      <td className="storage">240 GB SSD</td>
                      <td className="price">
                        <span rt-currency-symbol="">$</span>
                        <span rt-price="">299.00</span>
                        /mo
                      </td>
                      <td>
                        <div className="btn__two primary__btn">sign up</div>
                      </td>
                    </tr>
                    <tr>
                      <td className="package">Enhanced SSD 64</td>
                      <td className="process">Intel Xeon 12-Core 24-Thread</td>
                      <td className="ram">64 GB</td>
                      <td className="storage">240 GB SSD</td>
                      <td className="price">
                        <span rt-currency-symbol="">$</span>
                        <span rt-price="">399.00</span>
                        /mo
                      </td>
                      <td>
                        <div className="btn__two primary__btn">sign up</div>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="additional-content">
                  <div className="plan-extra">
                    <p className="text-capitalize text-center font-small">all plan come with</p>
                  </div>
                </div>
                <table className="table table-hover table-responsive table-bottom">
                  <tbody className="table__content">
                    <tr>
                      <td className="package">
                        <span className="content">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 300 Websites
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </span>
                      </td>
                      <td className="process">
                        <span className="content">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Bandwidth
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </span>
                      </td>
                      <td className="ram">
                        <span className="content">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Bandwidth
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </span>
                      </td>
                      <td className="storage">
                        <span className="content">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Bandwidth
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="package">
                        <span className="content">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Free Domain ($9.99 value)
                          </span>
                        </span>
                      </td>
                      <td className="process">
                        <span className="content">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Free SSL
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </span>
                      </td>
                      <td className="ram">
                        <span className="content">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Free SSL
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </span>
                      </td>
                      <td className="storage">
                        <span className="content">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Free SSL
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="package">
                        <span className="content">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 24/7/365 Support
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </span>
                      </td>
                      <td className="process">
                        <span className="content">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 250 GB NVMe Storage
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </span>
                      </td>
                      <td className="ram">
                        <span className="content">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 250 GB NVMe Storage
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </span>
                      </td>
                      <td className="storage">
                        <span className="content">
                          <span className="text">
                            <i className="fa-regular fa-check" /> 250 GB NVMe Storage
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="package">
                        <span className="content">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Free SSL
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </span>
                      </td>
                      <td className="process">
                        <span className="content">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Free SSL
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </span>
                      </td>
                      <td className="ram">
                        <span className="content">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Free SSL
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </span>
                      </td>
                      <td className="storage">
                        <span className="content">
                          <span className="text">
                            <i className="fa-regular fa-check" /> Unlimited Free SSL
                          </span>{" "}
                          <span
                            className="tolltip"
                            data-bs-toggle="tooltip"
                            data-bs-placement="bottom"
                            title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                          >
                            <i className="fa-light fa-circle-question" />
                          </span>
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            {/* PRICING PLAN */}
            <div className="tab__content" id="yearly">
              <table className="table">
                <thead className="heading__bg">
                  <tr>
                    <th className="cell">Value</th>
                    <th className="cell">Core</th>
                    <th className="cell">RAM</th>
                    <th className="cell">Storage</th>
                    <th className="cell">Monthly Price</th>
                    <th className="cell" />
                  </tr>
                </thead>
                <tbody className="table__content">
                  <tr>
                    <td className="package">Standard 4</td>
                    <td className="process">Intel Xeon 4-Core 8-Thread</td>
                    <td className="ram">4 GB</td>
                    <td className="storage">1 TB HDD</td>
                    <td className="price">$367.00/mo</td>
                    <td>
                      <div className="btn__two primary__btn">sign up</div>
                    </td>
                  </tr>
                  <tr>
                    <td className="package">Standard 4</td>
                    <td className="process">Intel Xeon 4-Core 8-Thread</td>
                    <td className="ram">8 GB</td>
                    <td className="storage">1 TB HDD</td>
                    <td className="price">$499.00/mo</td>
                    <td>
                      <div className="btn__two primary__btn">sign up</div>
                    </td>
                  </tr>
                  <tr>
                    <td className="package">Standard 8</td>
                    <td className="process">Intel Xeon 4-Core 8-Thread</td>
                    <td className="ram">16 GB</td>
                    <td className="storage">1 TB HDD</td>
                    <td className="price">$599.00/mo</td>
                    <td>
                      <div className="btn__two primary__btn">sign up</div>
                    </td>
                  </tr>
                  <tr>
                    <td className="package">Standard 16</td>
                    <td className="process">Intel Xeon 12-Core 24-Thread</td>
                    <td className="ram">16 GB</td>
                    <td className="storage">2 TB HDD</td>
                    <td className="price">$499.00/mo</td>
                    <td>
                      <div className="btn__two primary__btn">sign up</div>
                    </td>
                  </tr>
                  <tr>
                    <td className="package">Enhanced 32</td>
                    <td className="process">Intel Xeon 12-Core 24-Thread</td>
                    <td className="ram">32 GB</td>
                    <td className="storage">2 TB HDD</td>
                    <td className="price">$699.00/mo</td>
                    <td>
                      <div className="btn__two primary__btn">sign up</div>
                    </td>
                  </tr>
                  <tr>
                    <td className="package">Enhanced 64</td>
                    <td className="process">Intel Xeon 12-Core 24-Thread</td>
                    <td className="ram">64 GB</td>
                    <td className="storage">2 TB HDD</td>
                    <td className="price">$899.00/mo</td>
                    <td>
                      <div className="btn__two primary__btn">sign up</div>
                    </td>
                  </tr>
                  <tr>
                    <td className="package">Enhanced SSD 16</td>
                    <td className="process">Intel Xeon 12-Core 24-Thread</td>
                    <td className="ram">16 GB</td>
                    <td className="storage">240 GB SSD</td>
                    <td className="price">$499.00/mo</td>
                    <td>
                      <div className="btn__two primary__btn">sign up</div>
                    </td>
                  </tr>
                  <tr>
                    <td className="package">Enhanced SSD 64</td>
                    <td className="process">Intel Xeon 12-Core 24-Thread</td>
                    <td className="ram">64 GB</td>
                    <td className="storage">240 GB SSD</td>
                    <td className="price">$599.00/mo</td>
                    <td>
                      <div className="btn__two primary__btn">sign up</div>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div className="additional-content">
                <div className="plan-extra">
                  <p className="text-capitalize text-center font-small">all plan come with</p>
                </div>
              </div>
              <table className="table table-hover table-responsive table-bottom">
                <tbody className="table__content">
                  <tr>
                    <td className="package">
                      <span className="content">
                        <span className="text">
                          <i className="fa-regular fa-check" /> 300 Websites
                        </span>{" "}
                        <span
                          className="tolltip"
                          data-bs-toggle="tooltip"
                          data-bs-placement="bottom"
                          title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                        >
                          <i className="fa-light fa-circle-question" />
                        </span>
                      </span>
                    </td>
                    <td className="process">
                      <span className="content">
                        <span className="text">
                          <i className="fa-regular fa-check" /> Unlimited Bandwidth
                        </span>{" "}
                        <span
                          className="tolltip"
                          data-bs-toggle="tooltip"
                          data-bs-placement="bottom"
                          title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                        >
                          <i className="fa-light fa-circle-question" />
                        </span>
                      </span>
                    </td>
                    <td className="ram">
                      <span className="content">
                        <span className="text">
                          <i className="fa-regular fa-check" /> Unlimited Bandwidth
                        </span>{" "}
                        <span
                          className="tolltip"
                          data-bs-toggle="tooltip"
                          data-bs-placement="bottom"
                          title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                        >
                          <i className="fa-light fa-circle-question" />
                        </span>
                      </span>
                    </td>
                    <td className="storage">
                      <span className="content">
                        <span className="text">
                          <i className="fa-regular fa-check" /> Unlimited Bandwidth
                        </span>{" "}
                        <span
                          className="tolltip"
                          data-bs-toggle="tooltip"
                          data-bs-placement="bottom"
                          title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                        >
                          <i className="fa-light fa-circle-question" />
                        </span>
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="package">
                      <span className="content">
                        <span className="text">
                          <i className="fa-regular fa-check" /> Free Domain ($9.99 value)
                        </span>
                      </span>
                    </td>
                    <td className="process">
                      <span className="content">
                        <span className="text">
                          <i className="fa-regular fa-check" /> Unlimited Free SSL
                        </span>{" "}
                        <span
                          className="tolltip"
                          data-bs-toggle="tooltip"
                          data-bs-placement="bottom"
                          title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                        >
                          <i className="fa-light fa-circle-question" />
                        </span>
                      </span>
                    </td>
                    <td className="ram">
                      <span className="content">
                        <span className="text">
                          <i className="fa-regular fa-check" /> Unlimited Free SSL
                        </span>{" "}
                        <span
                          className="tolltip"
                          data-bs-toggle="tooltip"
                          data-bs-placement="bottom"
                          title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                        >
                          <i className="fa-light fa-circle-question" />
                        </span>
                      </span>
                    </td>
                    <td className="storage">
                      <span className="content">
                        <span className="text">
                          <i className="fa-regular fa-check" /> Unlimited Free SSL
                        </span>{" "}
                        <span
                          className="tolltip"
                          data-bs-toggle="tooltip"
                          data-bs-placement="bottom"
                          title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                        >
                          <i className="fa-light fa-circle-question" />
                        </span>
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="package">
                      <span className="content">
                        <span className="text">
                          <i className="fa-regular fa-check" /> 24/7/365 Support
                        </span>{" "}
                        <span
                          className="tolltip"
                          data-bs-toggle="tooltip"
                          data-bs-placement="bottom"
                          title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                        >
                          <i className="fa-light fa-circle-question" />
                        </span>
                      </span>
                    </td>
                    <td className="process">
                      <span className="content">
                        <span className="text">
                          <i className="fa-regular fa-check" /> 250 GB NVMe Storage
                        </span>{" "}
                        <span
                          className="tolltip"
                          data-bs-toggle="tooltip"
                          data-bs-placement="bottom"
                          title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                        >
                          <i className="fa-light fa-circle-question" />
                        </span>
                      </span>
                    </td>
                    <td className="ram">
                      <span className="content">
                        <span className="text">
                          <i className="fa-regular fa-check" /> 250 GB NVMe Storage
                        </span>{" "}
                        <span
                          className="tolltip"
                          data-bs-toggle="tooltip"
                          data-bs-placement="bottom"
                          title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                        >
                          <i className="fa-light fa-circle-question" />
                        </span>
                      </span>
                    </td>
                    <td className="storage">
                      <span className="content">
                        <span className="text">
                          <i className="fa-regular fa-check" /> 250 GB NVMe Storage
                        </span>{" "}
                        <span
                          className="tolltip"
                          data-bs-toggle="tooltip"
                          data-bs-placement="bottom"
                          title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                        >
                          <i className="fa-light fa-circle-question" />
                        </span>
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="package">
                      <span className="content">
                        <span className="text">
                          <i className="fa-regular fa-check" /> Unlimited Free SSL
                        </span>{" "}
                        <span
                          className="tolltip"
                          data-bs-toggle="tooltip"
                          data-bs-placement="bottom"
                          title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                        >
                          <i className="fa-light fa-circle-question" />
                        </span>
                      </span>
                    </td>
                    <td className="process">
                      <span className="content">
                        <span className="text">
                          <i className="fa-regular fa-check" /> Unlimited Free SSL
                        </span>{" "}
                        <span
                          className="tolltip"
                          data-bs-toggle="tooltip"
                          data-bs-placement="bottom"
                          title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                        >
                          <i className="fa-light fa-circle-question" />
                        </span>
                      </span>
                    </td>
                    <td className="ram">
                      <span className="content">
                        <span className="text">
                          <i className="fa-regular fa-check" /> Unlimited Free SSL
                        </span>{" "}
                        <span
                          className="tolltip"
                          data-bs-toggle="tooltip"
                          data-bs-placement="bottom"
                          title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                        >
                          <i className="fa-light fa-circle-question" />
                        </span>
                      </span>
                    </td>
                    <td className="storage">
                      <span className="content">
                        <span className="text">
                          <i className="fa-regular fa-check" /> Unlimited Free SSL
                        </span>{" "}
                        <span
                          className="tolltip"
                          data-bs-toggle="tooltip"
                          data-bs-placement="bottom"
                          title="Unlock superior online experiences with our Unlimited Free SSL solutions, ensuring reliability, speed, and seamless functionality for your website needs."
                        >
                          <i className="fa-light fa-circle-question" />
                        </span>
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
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
                        How do I choose the right hosting plan?
                      </h4>
                    </div>
                    <div
                      id="item__one"
                      className="accordion-collapse collapse collapse show"
                      aria-labelledby="first"
                      data-bs-parent="#rts-accordion"
                    >
                      <div className="accordion-body">
                        Start with what you are building: shared hosting suits most small sites, WordPress hosting is
                        tuned for WordPress, and VPS or dedicated servers suit high-traffic or custom workloads.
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
                        Can I switch plans later?
                      </h4>
                    </div>
                    <div
                      id="item__two"
                      className="accordion-collapse collapse"
                      aria-labelledby="two"
                      data-bs-parent="#rts-accordion"
                    >
                      <div className="accordion-body">
                        Yes, you can upgrade or downgrade at any time from your account panel, and we will prorate the
                        difference.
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
                        Are there any hidden fees?
                      </h4>
                    </div>
                    <div
                      id="item__three"
                      className="accordion-collapse collapse"
                      aria-labelledby="three"
                      data-bs-parent="#rts-accordion"
                    >
                      <div className="accordion-body">
                        No. The price you see is the price you pay — renewal rates are shown upfront on every plan, with
                        no surprise charges.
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
                        Do you offer a money-back guarantee?
                      </h4>
                    </div>
                    <div
                      id="item__four"
                      className="accordion-collapse collapse"
                      aria-labelledby="four"
                      data-bs-parent="#rts-accordion"
                    >
                      <div className="accordion-body">
                        Yes, every plan includes a 30-day money-back guarantee, no questions asked.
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
                        What payment methods do you accept?
                      </h4>
                    </div>
                    <div
                      id="item__five"
                      className="accordion-collapse collapse"
                      aria-labelledby="five"
                      data-bs-parent="#rts-accordion"
                    >
                      <div className="accordion-body">
                        We accept all major cards plus a range of local and regional payment methods, shown at checkout.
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
                <a href="/support" className="contact__us primary__btn btn__two secondary__bg secondary__color">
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
