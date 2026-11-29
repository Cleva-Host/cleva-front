import type { Metadata } from "next";
import { BodyClass } from "@/components/layout/BodyClass";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Blog - Cleva",
  description: "Your Ultimate Solution for Web Hosting, Domains, and Reseller Services",
  path: "/blog-list",
});

export default function BlogListPage() {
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
      {/* shared hosting banner end */} {/* Blog Area */}
      <div className="rts-blog-area section__padding">
        <div className="container">
          <div className="row g-40">
            <div className="col-lg-8">
              <div className="rts-blog-list">
                {/* single blog post */}
                <div className="single-post">
                  <a href="#">
                    <img src="/assets/images/blog/blog-list-1.png" width="870" height="440" alt="" />
                  </a>
                  <div className="single-post__meta">
                    <div className="author__date__cat">
                      <div className="author">
                        <i className="fa-regular fa-circle-user" /> By <a href="#">Emran Hossen</a>
                      </div>
                      <span className="date">
                        <i className="fa-regular fa-clock" /> 15 Jan, 2023
                      </span>
                      <div className="cat">
                        <i className="fa-regular fa-tags" /> <a href="#">Web Hosting</a>
                      </div>
                    </div>
                    <a href="#" className="title fw-bold">
                      WooCommerce vs Shopify: Ecommerce Face-off (2023 Comparison)
                    </a>
                    <p className="excerpt">
                      According to a newly adopted definition of cities proposed by the European Commission and now
                      shared by a number of major international organizations such as the OECD, the World Bank and
                      UN-Habitat, an estimated 75% of the world's population live in urbanized areas...
                    </p>
                    <a href="/blog-details" className="readmore__btn rts-btn rts-btn-primary">
                      read more
                    </a>
                  </div>
                </div>
                {/* single blog post end */} {/* single blog post */}
                <div className="single-post">
                  <a href="#">
                    <img src="/assets/images/blog/blog-list-2.png" width="870" height="440" alt="" />
                  </a>
                  <div className="single-post__meta">
                    <div className="author__date__cat">
                      <div className="author">
                        <i className="fa-regular fa-circle-user" /> By <a href="#">Emran Hossen</a>
                      </div>
                      <span className="date">
                        <i className="fa-regular fa-clock" /> 15 Jan, 2023
                      </span>
                      <div className="cat">
                        <i className="fa-regular fa-tags" /> <a href="#">Web Hosting</a>
                      </div>
                    </div>
                    <a href="#" className="title fw-bold">
                      How to Add Product Tags, Attributes, and Categories to WooCommerce
                    </a>
                    <p className="excerpt">
                      According to a newly adopted definition of cities proposed by the European Commission and now
                      shared by a number of major international organizations such as the OECD, the World Bank and
                      UN-Habitat, an estimated 75% of the world's population live in urbanized areas...
                    </p>
                    <a href="/blog-details" className="readmore__btn rts-btn rts-btn-primary">
                      read more
                    </a>
                  </div>
                </div>
                {/* single blog post end */} {/* single blog post */}
                <div className="single-post">
                  <a href="#">
                    <img src="/assets/images/blog/blog-list-3.png" width="870" height="440" alt="" />
                  </a>
                  <div className="single-post__meta">
                    <div className="author__date__cat">
                      <div className="author">
                        <i className="fa-regular fa-circle-user" /> By <a href="#">Emran Hossen</a>
                      </div>
                      <span className="date">
                        <i className="fa-regular fa-clock" /> 15 Jan, 2023
                      </span>
                      <div className="cat">
                        <i className="fa-regular fa-tags" /> <a href="#">Web Hosting</a>
                      </div>
                    </div>
                    <a href="#" className="title fw-bold">
                      Announcing the Cloud ways Cron Optimizer for WordPress
                    </a>
                    <p className="excerpt">
                      According to a newly adopted definition of cities proposed by the European Commission and now
                      shared by a number of major international organizations such as the OECD, the World Bank and
                      UN-Habitat, an estimated 75% of the world's population live in urbanized areas...
                    </p>
                    <a href="/blog-details" className="readmore__btn rts-btn rts-btn-primary">
                      read more
                    </a>
                  </div>
                </div>
                {/* single blog post end */}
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
            </div>
            <div className="col-lg-4">
              <div className="rts-sidebar">
                {/* single widget */}
                <div className="rts-single-widget search-widget">
                  <form action="#" method="post">
                    <input type="text" name="s" id="search" placeholder="Enter Keyword" required />{" "}
                    <button type="submit">
                      <i className="fa-regular fa-search" />
                    </button>
                  </form>
                </div>
                {/* single widget end */} {/* single widget start */}
                <div className="rts-single-widget category-widget">
                  <h4 className="widget-title">All Services</h4>
                  <ul className="list-unstyled cat__counter">
                    <li className="single-cat">
                      <a href="#">
                        Space Planning{" "}
                        <span>
                          <i className="fa-regular fa-arrow-right" />
                        </span>
                      </a>
                    </li>
                    <li className="single-cat">
                      <a href="#">
                        Interior design{" "}
                        <span>
                          <i className="fa-regular fa-arrow-right" />
                        </span>
                      </a>
                    </li>
                    <li className="single-cat">
                      <a href="#">
                        Remodeling Services{" "}
                        <span>
                          <i className="fa-regular fa-arrow-right" />
                        </span>
                      </a>
                    </li>
                    <li className="single-cat">
                      <a href="#">
                        Urban Planning{" "}
                        <span>
                          <i className="fa-regular fa-arrow-right" />
                        </span>
                      </a>
                    </li>
                    <li className="single-cat">
                      <a href="#">
                        Kitchen Cabinet{" "}
                        <span>
                          <i className="fa-regular fa-arrow-right" />
                        </span>
                      </a>
                    </li>
                    <li className="single-cat">
                      <a href="#">
                        3d Visualization{" "}
                        <span>
                          <i className="fa-regular fa-arrow-right" />
                        </span>
                      </a>
                    </li>
                  </ul>
                </div>
                {/* single widget end */} {/* single widget start */}
                <div className="rts-single-widget recentpost-widget">
                  <h4 className="widget-title">Recent Post</h4>
                  <div className="recent-posts">
                    <div className="single-post">
                      <div className="thumb">
                        <img src="/assets/images/blog/blog-recent-1.png" alt="" height="85" width="85" />
                      </div>
                      <div className="meta">
                        <span className="published">
                          <i className="fa-regular fa-clock" /> 15 Jan, 2023
                        </span>
                        <h6 className="title">
                          <a href="#">We would love to share a similar experience</a>
                        </h6>
                      </div>
                    </div>
                    <div className="single-post">
                      <div className="thumb">
                        <img src="/assets/images/blog/blog-recent-2.png" alt="" height="85" width="85" />
                      </div>
                      <div className="meta">
                        <span className="published">
                          <i className="fa-regular fa-clock" /> 15 Jan, 2023
                        </span>
                        <h6 className="title">
                          <a href="#">We would love to share a similar experience</a>
                        </h6>
                      </div>
                    </div>
                    <div className="single-post">
                      <div className="thumb">
                        <img src="/assets/images/blog/blog-recent-3.png" alt="" height="85" width="85" />
                      </div>
                      <div className="meta">
                        <span className="published">
                          <i className="fa-regular fa-clock" /> 15 Jan, 2023
                        </span>
                        <h6 className="title">
                          <a href="#">We would love to share a similar experience</a>
                        </h6>
                      </div>
                    </div>
                  </div>
                </div>
                {/* single widget end */} {/* single widget start */}
                <div className="rts-single-widget gallery-widget">
                  <h4 className="widget-title">Gallery Post</h4>
                  <div className="gallery-posts">
                    <a href="/blog-details" className="thumb">
                      <img src="/assets/images/blog/gallery-post-1.png" height="95" width="95" alt="" />
                    </a>{" "}
                    <a href="/blog-details" className="thumb">
                      <img src="/assets/images/blog/gallery-post-2.png" height="95" width="95" alt="" />
                    </a>{" "}
                    <a href="/blog-details" className="thumb">
                      <img src="/assets/images/blog/gallery-post-3.png" height="95" width="95" alt="" />
                    </a>{" "}
                    <a href="/blog-details" className="thumb">
                      <img src="/assets/images/blog/gallery-post-4.png" height="95" width="95" alt="" />
                    </a>{" "}
                    <a href="/blog-details" className="thumb">
                      <img src="/assets/images/blog/gallery-post-5.png" height="95" width="95" alt="" />
                    </a>{" "}
                    <a href="/blog-details" className="thumb">
                      <img src="/assets/images/blog/gallery-post-6.png" height="95" width="95" alt="" />
                    </a>
                  </div>
                </div>
                {/* single widget end */} {/* single widget start */}
                <div className="rts-single-widget tags-widget">
                  <h4 className="widget-title">popular tags</h4>
                  <div className="popular-tags">
                    <ul className="list-unstyled tags-style">
                      <li className="tags">
                        <a href="#">service</a>
                      </li>
                      <li className="tags">
                        <a href="#">Business</a>
                      </li>
                      <li className="tags">
                        <a href="#">Growth</a>
                      </li>
                      <li className="tags">
                        <a href="#">Kitchen</a>
                      </li>
                      <li className="tags">
                        <a href="#">Interior Design</a>
                      </li>
                      <li className="tags">
                        <a href="#">Solution</a>
                      </li>
                      <li className="tags">
                        <a href="#">Urban</a>
                      </li>
                      <li className="tags">
                        <a href="#">Buildings</a>
                      </li>
                      <li className="tags">
                        <a href="#">Architecture</a>
                      </li>
                    </ul>
                  </div>
                </div>
                {/* single widget end */}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Blog Area End */} {/* FOOTER AREA */}
      <Footer />
    </>
  );
}
