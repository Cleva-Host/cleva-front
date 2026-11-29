import type { Metadata } from "next";
import { BodyClass } from "@/components/layout/BodyClass";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Blog - Cleva",
  description: "Your Ultimate Solution for Web Hosting, Domains, and Reseller Services",
  path: "/blog",
});

export default function BlogPage() {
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
              <div className="rts-hosting-banner rts-hosting-banner__content blog__banner">
                <span className="starting__price">Blog &amp; Article</span>
                <h1 className="banner-title">Latest News &amp; Articale</h1>
                <p className="slogan">
                  You can also do this by logging into a server directly, but the process requires some technical
                  knowledge since a single mistake can break your entire site...
                </p>
                <div className="hosting-action">
                  <a href="/blog-details" className="btn__two secondary__bg secondary__color">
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
      {/* shared hosting banner end */} {/* BLOG */}
      <section className="rts-blog pt-120">
        <div className="container">
          <div className="row justify-content-sm-center justify-content-md-start g-30">
            <div className="col-lg-4 col-md-6 col-sm-10">
              <div className="rts-blog__single">
                <a href="/blog-details">
                  <img className="blog__thumb" src="/assets/images/blog/blog-1.png" alt="blog post thumb" />
                </a>
                <div className="rts-blog__single--meta">
                  <div className="cat__date">
                    <a href="#" className="cat">
                      Web Hosting
                    </a>{" "}
                    <span className="date">19 Sep, 2023</span>
                  </div>
                  <a href="/blog-details" className="title">
                    Attentive was born in 2015 help sales teams VPS hosting
                  </a>
                  <div className="rts-blog__single--author">
                    <div className="author">
                      <img src="/assets/images/author/author__one.png" alt="" />
                    </div>
                    <div className="author__content">
                      <a href="#">Mack jon</a> <span>Developer &amp; Web serenity</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-10">
              <div className="rts-blog__single">
                <a href="/blog-details">
                  <img className="blog__thumb" src="/assets/images/blog/blog-2.png" alt="blog post thumb" />
                </a>
                <div className="rts-blog__single--meta">
                  <div className="cat__date">
                    <a href="#" className="cat">
                      Web Hosting
                    </a>{" "}
                    <span className="date">19 Sep, 2023</span>
                  </div>
                  <a href="/blog-details" className="title">
                    Attentive was born in 2015 help sales teams VPS hosting
                  </a>
                  <div className="rts-blog__single--author">
                    <div className="author">
                      <img src="/assets/images/author/author__two.png" alt="" />
                    </div>
                    <div className="author__content">
                      <a href="#">Zent jon</a> <span>Developer</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-10">
              <div className="rts-blog__single">
                <a href="/blog-details">
                  <img className="blog__thumb" src="/assets/images/blog/blog-3.png" alt="blog post thumb" />
                </a>
                <div className="rts-blog__single--meta">
                  <div className="cat__date">
                    <a href="#" className="cat">
                      Web Hosting
                    </a>{" "}
                    <span className="date">19 Sep, 2023</span>
                  </div>
                  <a href="/blog-details" className="title">
                    Attentive was born in 2015 help sales teams VPS hosting
                  </a>
                  <div className="rts-blog__single--author">
                    <div className="author">
                      <img src="/assets/images/author/author__three.png" alt="" />
                    </div>
                    <div className="author__content">
                      <a href="#">Ahmad Yeamin</a> <span>Developer</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-10">
              <div className="rts-blog__single">
                <a href="/blog-details">
                  <img className="blog__thumb" src="/assets/images/blog/blog-6.png" alt="blog post thumb" />
                </a>
                <div className="rts-blog__single--meta">
                  <div className="cat__date">
                    <a href="#" className="cat">
                      Web Hosting
                    </a>{" "}
                    <span className="date">19 Sep, 2023</span>
                  </div>
                  <a href="/blog-details" className="title">
                    Attentive was born in 2015 help sales teams VPS hosting
                  </a>
                  <div className="rts-blog__single--author">
                    <div className="author">
                      <img src="/assets/images/author/author__four.png" alt="" />
                    </div>
                    <div className="author__content">
                      <a href="#">Samira</a> <span>Marketer</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-10">
              <div className="rts-blog__single">
                <a href="/blog-details">
                  <img className="blog__thumb" src="/assets/images/blog/blog-7.png" alt="blog post thumb" />
                </a>
                <div className="rts-blog__single--meta">
                  <div className="cat__date">
                    <a href="#" className="cat">
                      Web Hosting
                    </a>{" "}
                    <span className="date">19 Sep, 2023</span>
                  </div>
                  <a href="/blog-details" className="title">
                    Attentive was born in 2015 help sales teams VPS hosting
                  </a>
                  <div className="rts-blog__single--author">
                    <div className="author">
                      <img src="/assets/images/author/author__one.png" alt="" />
                    </div>
                    <div className="author__content">
                      <a href="#">Mack jon</a> <span>Developer &amp; Web serenity</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-10">
              <div className="rts-blog__single">
                <a href="/blog-details">
                  <img className="blog__thumb" src="/assets/images/blog/blog-8.png" alt="blog post thumb" />
                </a>
                <div className="rts-blog__single--meta">
                  <div className="cat__date">
                    <a href="#" className="cat">
                      Web Hosting
                    </a>{" "}
                    <span className="date">19 Sep, 2023</span>
                  </div>
                  <a href="/blog-details" className="title">
                    Attentive was born in 2015 help sales teams VPS hosting
                  </a>
                  <div className="rts-blog__single--author">
                    <div className="author">
                      <img src="/assets/images/author/author__two.png" alt="" />
                    </div>
                    <div className="author__content">
                      <a href="#">Ashique Mahmud</a> <span>Frontend Developer</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-10">
              <div className="rts-blog__single">
                <a href="/blog-details">
                  <img className="blog__thumb" src="/assets/images/blog/blog-9.png" alt="blog post thumb" />
                </a>
                <div className="rts-blog__single--meta">
                  <div className="cat__date">
                    <a href="#" className="cat">
                      Web Hosting
                    </a>{" "}
                    <span className="date">19 Sep, 2023</span>
                  </div>
                  <a href="/blog-details" className="title">
                    Attentive was born in 2015 help sales teams VPS hosting
                  </a>
                  <div className="rts-blog__single--author">
                    <div className="author">
                      <img src="/assets/images/author/author__three.png" alt="" />
                    </div>
                    <div className="author__content">
                      <a href="#">Jhone Doe</a> <span>Developer &amp; Web serenity</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-10">
              <div className="rts-blog__single">
                <a href="/blog-details">
                  <img className="blog__thumb" src="/assets/images/blog/blog-10.png" alt="blog post thumb" />
                </a>
                <div className="rts-blog__single--meta">
                  <div className="cat__date">
                    <a href="#" className="cat">
                      Web Hosting
                    </a>{" "}
                    <span className="date">19 Sep, 2023</span>
                  </div>
                  <a href="/blog-details" className="title">
                    Attentive was born in 2015 help sales teams VPS hosting
                  </a>
                  <div className="rts-blog__single--author">
                    <div className="author">
                      <img src="/assets/images/author/author__four.png" alt="" />
                    </div>
                    <div className="author__content">
                      <a href="#">Eliza Stella</a> <span>Marketer</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-10">
              <div className="rts-blog__single">
                <a href="/blog-details">
                  <img className="blog__thumb" src="/assets/images/blog/blog-11.png" alt="blog post thumb" />
                </a>
                <div className="rts-blog__single--meta">
                  <div className="cat__date">
                    <a href="#" className="cat">
                      Web Hosting
                    </a>{" "}
                    <span className="date">19 Sep, 2023</span>
                  </div>
                  <a href="/blog-details" className="title">
                    Attentive was born in 2015 help sales teams VPS hosting
                  </a>
                  <div className="rts-blog__single--author">
                    <div className="author">
                      <img src="/assets/images/author/author__one.png" alt="" />
                    </div>
                    <div className="author__content">
                      <a href="#">Mack jon</a> <span>Developer &amp; Web serenity</span>
                    </div>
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
      {/* BLOG END */} {/* FOOTER AREA */}
      <Footer />
    </>
  );
}
