import type { Metadata } from "next";
import { BodyClass } from "@/components/layout/BodyClass";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Knowledgebase - Cleva",
  description: "Your Ultimate Solution for Web Hosting, Domains, and Reseller Services",
  path: "/knowledgebase",
});

export default function KnowledgebasePage() {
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
              <div className="rts-hosting-banner rts-hosting-banner__content w-550">
                <span className="starting__price" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                  Knowledgebase
                </span>
                <h1 className="banner-title" data-sal="slide-down" data-sal-delay="200" data-sal-duration="800">
                  knowledgebase List
                </h1>
                <p className="slogan" data-sal="slide-down" data-sal-delay="300" data-sal-duration="800">
                  We collaborate with the providers of best-of-breed technologies, services, and other streams.
                </p>
                <div className="hosting-action">
                  <a href="/pricing" className="btn__two secondary__bg secondary__color">
                    Start Now <i className="fa-regular fa-long-arrow-right" />
                  </a>
                </div>
              </div>
              <div className="rts-hosting-banner__image mt-md-5">
                <img src="/assets/images/banner/knowledgebase.png" alt="" />{" "}
                <img
                  className="shape-image one"
                  src="/assets/images/banner/banner__business__mail__image-sm1.svg"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* shared hosting banner end */} {/* KNOWLEDGE BASE ITEM */}
      <div className="rts-knowledgebase pt--120 pb--60">
        <div className="container">
          <div className="row g-5">
            <div className="col-xl-4 col-lg-5">
              <div className="rts-sidebar">
                <div className="rts-single-widget category-widget knowledge__tab__section">
                  <h4 className="widget-title">Knowledgebase</h4>
                  <ul className="list-unstyled cat__counter nav nav-tabs" id="myTab" role="tablist">
                    <li className="single-cat nav-item" role="presentation">
                      <button
                        className="button-tab"
                        id="share-hosting"
                        data-bs-toggle="tab"
                        data-bs-target="#share-hosting-tab"
                        type="button"
                        role="tab"
                        aria-controls="share-hosting"
                        aria-selected="true"
                        tabIndex={0}
                      >
                        Share Hosting <span>(10)</span>
                      </button>
                    </li>
                    <li className="single-cat nav-item" role="presentation">
                      <button
                        className="button-tab"
                        id="ssl"
                        data-bs-toggle="tab"
                        data-bs-target="#ssl-tab"
                        type="button"
                        role="tab"
                        aria-controls="ssl"
                        aria-selected="false"
                        tabIndex={0}
                      >
                        Certificates SSL <span>(5)</span>
                      </button>
                    </li>
                    <li className="single-cat nav-item" role="presentation">
                      <button
                        className="button-tab"
                        id="domain-transfer"
                        data-bs-toggle="tab"
                        data-bs-target="#domain-transfer-tab"
                        type="button"
                        role="tab"
                        aria-controls="domain-transfer"
                        aria-selected="false"
                        tabIndex={0}
                      >
                        Domain Transfers <span>(5)</span>
                      </button>
                    </li>
                    <li className="single-cat nav-item" role="presentation">
                      <button
                        className="button-tab"
                        id="cloud-hosting"
                        data-bs-toggle="tab"
                        data-bs-target="#cloud-hosting-tab"
                        type="button"
                        role="tab"
                        aria-controls="cloud-hosting"
                        aria-selected="false"
                        tabIndex={0}
                      >
                        Cloud VPS <span>(5)</span>
                      </button>
                    </li>
                    <li className="single-cat nav-item" role="presentation">
                      <button
                        className="button-tab"
                        id="dedicated"
                        data-bs-toggle="tab"
                        data-bs-target="#dedicated-tab"
                        type="button"
                        role="tab"
                        aria-controls="dedicated"
                        aria-selected="false"
                        tabIndex={0}
                      >
                        Dedicated Servers <span>(5)</span>
                      </button>
                    </li>
                    <li className="single-cat nav-item" role="presentation">
                      <button
                        className="button-tab"
                        id="email-service"
                        data-bs-toggle="tab"
                        data-bs-target="#email-service-tab"
                        type="button"
                        role="tab"
                        aria-controls="email-service"
                        aria-selected="false"
                        tabIndex={0}
                      >
                        Email Service <span>(5)</span>
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-xl-8 col-lg-7">
              <div className="tab-content" id="myTabContent">
                <div
                  className="tab-pane fade active show knowledge__content"
                  id="share-hosting-tab"
                  role="tabpanel"
                  aria-labelledby="share-hosting"
                >
                  <div className="content-list">
                    <div className="single-content">
                      <h5>Share Hosting</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Certificates SSL</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Domain Transfers</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Cloud VPS</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Dedicated Servers</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="tab-pane  fade knowledge__content" id="ssl-tab" role="tabpanel" aria-labelledby="ssl">
                  <div className="content-list">
                    <div className="single-content">
                      <h5>Share Hosting</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Certificates SSL</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Domain Transfers</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Cloud VPS</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Dedicated Servers</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane  fade knowledge__content"
                  id="domain-transfer-tab"
                  role="tabpanel"
                  aria-labelledby="domain-transfer"
                >
                  <div className="content-list">
                    <div className="single-content">
                      <h5>Share Hosting</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Certificates SSL</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Domain Transfers</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Cloud VPS</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Dedicated Servers</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane fade  knowledge__content"
                  id="cloud-hosting-tab"
                  role="tabpanel"
                  aria-labelledby="cloud-hosting"
                >
                  <div className="content-list">
                    <div className="single-content">
                      <h5>Share Hosting</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Certificates SSL</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Domain Transfers</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Cloud VPS</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Dedicated Servers</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane fade  knowledge__content"
                  id="dedicated-tab"
                  role="tabpanel"
                  aria-labelledby="dedicated"
                >
                  <div className="content-list">
                    <div className="single-content">
                      <h5>Share Hosting</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Certificates SSL</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Domain Transfers</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Cloud VPS</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Dedicated Servers</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane fade  knowledge__content"
                  id="email-service-tab"
                  role="tabpanel"
                  aria-labelledby="email-service"
                >
                  <div className="content-list">
                    <div className="single-content">
                      <h5>Share Hosting</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Certificates SSL</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Domain Transfers</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Cloud VPS</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                    <div className="single-content">
                      <h5>Dedicated Servers</h5>
                      <p className="icon-text">
                        <span>
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        How to Create, Update, and Delete a Project?
                      </p>
                      <p>
                        A comprehensive guide on how you can create, update, and delete a project on the Cloudways
                        platform.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* KNOWLEDGE BASE ITEM END */} {/* SUPPORT AREA */}
      <div className="rts-support pb--60">
        <div className="container">
          <div className="row">
            <div className="rts-support__wrapper bg-white">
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
      {/* SUPPORT AREA END */} {/* CLEVA CTA */}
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
        {/* CLEVA CTA END */} {/* FOOTER AREA */}
        <Footer />
      </div>
    </>
  );
}
