import type { Metadata } from "next";
import { BodyClass } from "@/components/layout/BodyClass";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "FAQ - Cleva",
  description: "Your Ultimate Solution for Web Hosting, Domains, and Reseller Services",
  path: "/faq",
});

export default function FaqPage() {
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
              <div className="rts-hosting-banner rts-hosting-banner__content contact__banner">
                <span className="starting__price" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                  FAQ's
                </span>
                <h1 className="banner-title" data-sal="slide-down" data-sal-delay="200" data-sal-duration="800">
                  Frequently asked questions
                </h1>
                <p className="slogan" data-sal="slide-down" data-sal-delay="300" data-sal-duration="800">
                  You can also do this by logging into a server directly, but the process requires some technical
                  knowledge since a single mistake can break your entire site...
                </p>
                <div className="hosting-action">
                  <a href="#" className="btn__two secondary__bg secondary__color">
                    Ask a Question <i className="fa-regular fa-arrow-right" />
                  </a>
                </div>
              </div>
              <div className="rts-hosting-banner__image faq">
                <img src="/assets/images/banner/faq/banner__faq__image.svg" alt="" />{" "}
                <img
                  className="shape one rotate-one"
                  src="/assets/images/banner/faq/banner__faq__image-sm1.svg"
                  alt=""
                />{" "}
                <img
                  className="shape two rotate-two"
                  src="/assets/images/banner/faq/banner__faq__image-sm2.svg"
                  alt=""
                />{" "}
                <img className="shape three" src="/assets/images/banner/faq/banner__faq__image-sm3.svg" alt="" />{" "}
                <img className="shape four" src="/assets/images/banner/faq/banner__faq__image-sm4.svg" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* shared hosting banner end */} {/* SHARED HOSTING FAQ */}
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
      {/* SHARED HOSTING FAQ END */} {/* CONTACT START */}
      <section className="rts-contact-form bg-white no-bg border-bottom-light pb--120">
        <div className="container">
          <div className="row gy-30 justify-content-center">
            <div className="col-xl-6 col-lg-6 col-md-10">
              <div className="contact-form">
                <div
                  className="contact-form__content"
                  data-sal="slide-down"
                  data-sal-delay="100"
                  data-sal-duration="800"
                >
                  <div className="contact-form__content--image">
                    <img src="/assets/images/contact/contact-form.png" width="260" height="188" alt="" />
                  </div>
                  <h1 className="contact-form__content--title">Ask a Question</h1>
                  <p className="contact-form__content--description">
                    Schedule a call today and one of our experts to help you decide which service is ideal for your
                    business and budget.
                  </p>
                  <div className="contact__shape support-page">
                    <img src="/assets/images/contact/contact__animated__arrow.svg" alt="" />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-5 col-lg-6 offset-xl-1 col-md-10">
              <div className="form">
                <h5>Send a message</h5>
                <form className="form__content" method="post" action="#">
                  <div className="form__control">
                    <input
                      type="text"
                      className="input-form"
                      name="name"
                      id="name"
                      placeholder="what is your name?"
                      required
                    />{" "}
                    <input
                      type="email"
                      className="input-form"
                      name="email"
                      id="email"
                      placeholder="Email Address"
                      required
                    />
                  </div>
                  <div className="form__control">
                    <input
                      type="text"
                      className="input-form"
                      name="phone"
                      id="phone"
                      placeholder="Phone Number"
                      required
                    />{" "}
                    <select name="select" id="select" className="input-form">
                      <option value="1">Select a state</option>
                      <option value="Bangladesh">Bangladesh</option>
                      <option value="India">India</option>
                      <option value="Pakistan">Pakistan</option>
                      <option value="Nepal">Nepal</option>
                      <option value="Maldives">Maldives</option>
                    </select>
                  </div>
                  <textarea
                    name="message"
                    id="message"
                    cols={30}
                    rows={10}
                    placeholder="A brief description about your consultation"
                    required
                  />{" "}
                  <input type="checkbox" name="checkbox" id="checkbox" />{" "}
                  <label htmlFor="checkbox">
                    By submitting your information you provide written consent to cleva and its family of brands
                    contacting you.
                  </label>{" "}
                  <button type="submit" className="submit__btn">
                    Submit Now
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CONTACT END */} {/* FOOTER AREA */}
      <Footer />
    </>
  );
}
