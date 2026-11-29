import type { Metadata } from "next";
import { BodyClass } from "@/components/layout/BodyClass";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Blog - Cleva",
  description: "Your Ultimate Solution for Web Hosting, Domains, and Reseller Services",
  path: "/blog-grid-2",
});

export default function BlogGrid2Page() {
  return (
    <>
      <BodyClass className="page-template template-resell" />
      {/* HEADER AREA */}
      <Navbar />
      {/* HEADER AREA END */} {/* shared hosting banner */}
      <div className="rts-hosting-banner rts-hosting-banner-bg">
        <div className="container">
          <div className="row">
            <div className="banner-area">
              <div className="rts-hosting-banner rts-hosting-banner__content blog__banner">
                <span className="starting__price">Blog &amp; Article</span>
                <h1 className="banner-title">Latest News &amp; Articale</h1>
                <p className="slogan">
                  You can also do this by logging into a server directly, but the process requires some technical
                  knowledge since a single mistake can break your entire site...
                </p>
                <div className="hosting-action">
                  <a href="#" className="btn__two secondary__bg secondary__color">
                    View Details <i className="fa-regular fa-arrow-right" />
                  </a>
                </div>
              </div>
              <div className="rts-hosting-banner__image blog">
                <img src="/assets/images/banner/banner__blog__image.svg" alt="" />{" "}
                <img className="shape one left-right" src="/assets/images/banner/banner__blog__image-sm1.svg" alt="" />{" "}
                <img className="shape two show-hide" src="/assets/images/banner/banner__blog__image-sm2.svg" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* shared hosting banner end */} {/* CLEVA LATEST BLOG */}
      <section className="rts-blog-area blog-area-six inner pt--120">
        <div className="container">
          <div className="section-inner">
            <div className="row">
              <div className="col-lg-6">
                <div className="blog-wrapper">
                  <div className="image">
                    <img src="/assets/images/blog/blog-4.png" alt="" />
                  </div>
                  <div className="content">
                    <p className="blog-meta">
                      <span className="category">Web Hosting</span> <span className="round" />{" "}
                      <span className="date">12 Oct, 2023</span>
                    </p>
                    <h3 className="blog-title animated fadeIn">
                      <a href="#">Expanding Horizons: Announcing the Availability of 13 New Data Center</a>
                    </h3>
                    <p className="desc">
                      Cloudways is excited to announce the addition 16 new data centers Consisting...
                    </p>
                    <a href="#" className="read-more-btn">
                      Read More <i className="fa-light fa-angle-right" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="blog-wrapper">
                  <div className="image">
                    <img src="/assets/images/blog/blog-5.png" alt="" />
                  </div>
                  <div className="content">
                    <p className="blog-meta">
                      <span className="category">Cloud Hosting</span> <span className="round" />{" "}
                      <span className="date">12 Oct, 2023</span>
                    </p>
                    <h3 className="blog-title animated fadeIn">
                      <a href="#">Introducing Edge Page Caching, Argo Smart Routing and More</a>
                    </h3>
                    <p className="desc">
                      Cloudways is excited to announce the addition 16 new data centers Consisting...
                    </p>
                    <a href="#" className="read-more-btn">
                      Read More <i className="fa-light fa-angle-right" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="blog-wrapper">
                  <div className="image">
                    <img src="/assets/images/blog/blog-12.png" alt="" />
                  </div>
                  <div className="content">
                    <p className="blog-meta">
                      <span className="category">Web Hosting</span> <span className="round" />{" "}
                      <span className="date">12 Oct, 2023</span>
                    </p>
                    <h3 className="blog-title animated fadeIn">
                      <a href="#">Expanding Horizons: Announcing the Availability of 13 New Data Center</a>
                    </h3>
                    <p className="desc">
                      Cloudways is excited to announce the addition 16 new data centers Consisting...
                    </p>
                    <a href="#" className="read-more-btn">
                      Read More <i className="fa-light fa-angle-right" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="blog-wrapper">
                  <div className="image">
                    <img src="/assets/images/blog/blog-13.png" alt="" />
                  </div>
                  <div className="content">
                    <p className="blog-meta">
                      <span className="category">Cloud Hosting</span> <span className="round" />{" "}
                      <span className="date">12 Oct, 2023</span>
                    </p>
                    <h3 className="blog-title animated fadeIn">
                      <a href="#">Introducing Edge Page Caching, Argo Smart Routing and More</a>
                    </h3>
                    <p className="desc">
                      Cloudways is excited to announce the addition 16 new data centers Consisting...
                    </p>
                    <a href="#" className="read-more-btn">
                      Read More <i className="fa-light fa-angle-right" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="blog-wrapper">
                  <div className="image">
                    <img src="/assets/images/blog/blog-14.png" alt="" />
                  </div>
                  <div className="content">
                    <p className="blog-meta">
                      <span className="category">Web Hosting</span> <span className="round" />{" "}
                      <span className="date">12 Oct, 2023</span>
                    </p>
                    <h3 className="blog-title animated fadeIn">
                      <a href="#">Expanding Horizons: Announcing the Availability of 13 New Data Center</a>
                    </h3>
                    <p className="desc">
                      Cloudways is excited to announce the addition 16 new data centers Consisting...
                    </p>
                    <a href="#" className="read-more-btn">
                      Read More <i className="fa-light fa-angle-right" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="blog-wrapper">
                  <div className="image">
                    <img src="/assets/images/blog/blog-15.png" alt="" />
                  </div>
                  <div className="content">
                    <p className="blog-meta">
                      <span className="category">Cloud Hosting</span> <span className="round" />{" "}
                      <span className="date">12 Oct, 2023</span>
                    </p>
                    <h3 className="blog-title animated fadeIn">
                      <a href="#">Introducing Edge Page Caching, Argo Smart Routing and More</a>
                    </h3>
                    <p className="desc">
                      Cloudways is excited to announce the addition 16 new data centers Consisting...
                    </p>
                    <a href="#" className="read-more-btn">
                      Read More <i className="fa-light fa-angle-right" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="blog-wrapper">
                  <div className="image">
                    <img src="/assets/images/blog/blog-16.png" alt="" />
                  </div>
                  <div className="content">
                    <p className="blog-meta">
                      <span className="category">Web Hosting</span> <span className="round" />{" "}
                      <span className="date">12 Oct, 2023</span>
                    </p>
                    <h3 className="blog-title animated fadeIn">
                      <a href="#">Expanding Horizons: Announcing the Availability of 13 New Data Center</a>
                    </h3>
                    <p className="desc">
                      Cloudways is excited to announce the addition 16 new data centers Consisting...
                    </p>
                    <a href="#" className="read-more-btn">
                      Read More <i className="fa-light fa-angle-right" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="blog-wrapper">
                  <div className="image">
                    <img src="/assets/images/blog/blog-17.png" alt="" />
                  </div>
                  <div className="content">
                    <p className="blog-meta">
                      <span className="category">Cloud Hosting</span> <span className="round" />{" "}
                      <span className="date">12 Oct, 2023</span>
                    </p>
                    <h3 className="blog-title animated fadeIn">
                      <a href="#">Introducing Edge Page Caching, Argo Smart Routing and More</a>
                    </h3>
                    <p className="desc">
                      Cloudways is excited to announce the addition 16 new data centers Consisting...
                    </p>
                    <a href="#" className="read-more-btn">
                      Read More <i className="fa-light fa-angle-right" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="blog-pagination-area">
            <ul>
              <li>
                <a href="#">
                  <i className="fa-regular fa-chevron-left" />
                </a>
              </li>
              <li>
                <a className="active" href="#">
                  1
                </a>
              </li>
              <li>
                <a href="#">2</a>
              </li>
              <li>
                <a href="#">3</a>
              </li>
              <li>...</li>
              <li>
                <a href="#">8</a>
              </li>
              <li>
                <a href="#">9</a>
              </li>
              <li>
                <a href="#">
                  <i className="fa-regular fa-chevron-right" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
      {/* CLEVA LATEST BLOG END */} {/* FOOTER AREA */}
      <Footer />
    </>
  );
}
