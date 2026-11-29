import type { Metadata } from "next";
import { BodyClass } from "@/components/layout/BodyClass";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Blog - Cleva",
  description: "Your Ultimate Solution for Web Hosting, Domains, and Reseller Services",
  path: "/blog-details",
});

export default function BlogDetailsPage() {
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
      {/* shared hosting banner end */} {/* BLOG DETAILS */}
      <div className="rts-blog-details section__padding">
        <div className="container">
          <div className="row g-40">
            <div className="col-lg-8">
              <article className="blog-details">
                <div className="blog-details__featured-image">
                  <img src="/assets/images/blog/blog-post-details.jpg" alt="blog post" />
                </div>
                <div className="blog-details__article-meta mt--40">
                  <a href="#">
                    <span>
                      <i className="fa-light fa-user" />
                    </span>
                    Zayed Khan
                  </a>{" "}
                  <span>
                    <span>
                      <i className="fa-light fa-clock" />
                    </span>
                    20 Jan 2024, 10:30 pm
                  </span>{" "}
                  <a href="#">
                    <span>
                      <i className="fa-sharp fa-light fa-tags" />
                    </span>
                    Hosting Feature
                  </a>
                </div>
                <h3 className="blog-title">Building smart business solution for you</h3>
                <p>
                  Collaboratively pontificate bleeding edge resources with inexpensive methodologies globally initiate
                  multidisciplinary compatible architectures pidiously repurpose leading edge growth strategies with
                  just in time web readiness communicate timely meta services
                </p>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa dolorum officia iure, culpa nesciunt
                  omnis voluptas libero hic dicta vitae nulla quisquam modi deserunt, voluptatibus reprehenderit non
                  ipsum exercitationem maxime cum! Veniam quaerat, incidunt odio sunt voluptatum nostrum quod dolorem et
                  iusto magni, laborum ut a atque voluptatibus voluptates corrupti consequatur? Neque tempora totam
                  blanditiis doloribus omnis ducimus consequuntur quod ipsum repellat iure, in molestiae magnam quia!
                  Ullam natus illo, voluptates nemo fuga laboriosam distinctio nisi consequuntur quia aut repudiandae
                  delectus cumque officia ab minima suscipit voluptate ea velit hic sint quas dignissimos autem qui
                  earum! Incidunt iure inventore qui.
                </p>
                <blockquote className="rts-blockquote">
                  <h4>Building smart business solution for you</h4>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo repellat vero dicta velit,
                    doloribus, fugit exercitationem sapiente quibusdam voluptatibus deserunt quasi alias ducimus
                    corrupti Lorem ipsum dolor sit amet..
                  </p>
                  <span>Maria Sarapoba</span>
                </blockquote>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod aliquid perferendis magni nihil beatae,
                  delectus recusandae minus sequi molestiae iste, perspiciatis expedita amet suscipit? Consequatur
                  accusantium sed voluptatem et nulla dicta tempora. Error numquam earum, adipisci quod, placeat
                  voluptatibus similique sunt quis saepe omnis itaque. Vero saepe eius iste, veritatis voluptas tenetur,
                  porro repellat rem, quia fugiat ad sunt architecto amet expedita. Quibusdam recusandae adipisci ipsa
                  tenetur, nostrum quasi ut veritatis et rerum! Amet odio nam animi adipisci reprehenderit nostrum
                  repellat labore dignissimos. Tenetur distinctio possimus veritatis quasi unde rem nesciunt maiores vel
                  eveniet id! Eveniet deserunt atque molestiae alias!
                </p>
                <div className="row mb-5">
                  <div className="col-md-6">
                    <div className="post-image">
                      <img src="/assets/images/blog/post-1.jpg" alt="" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="post-image">
                      <img src="/assets/images/blog/post-2.jpg" alt="" />
                    </div>
                  </div>
                </div>
                <h3 className="sub-title fw-bold">Building smart business solution for you</h3>
                <p>
                  Gravida maecenas lobortis suscipit mus sociosqu convallis, mollis vestibulum donec aliquam risus
                  sapien ridiculus, nulla sollicitudin eget in venenatis. Tortor montes platea iaculis posuere per
                  mauris, eros porta blandit curabitur ullamcorper varius nostra ante risus egestas.
                </p>
                <div className="row mb-5 align-items-center">
                  <div className="col-md-5">
                    <div className="post-image mb-5 mb-lg-0">
                      <img src="/assets/images/blog/post-3.jpg" alt="" />
                    </div>
                  </div>
                  <div className="col-md-7">
                    <div className="check-area-details">
                      <div className="single-check">
                        <i className="far fa-check-circle" /> <span>How will activities traditional manufacturing</span>
                      </div>
                      <div className="single-check">
                        <i className="far fa-check-circle" /> <span>All these digital and projects aim to enhance</span>
                      </div>
                      <div className="single-check">
                        <i className="far fa-check-circle" /> <span>I monitor my software that takes screenshots</span>
                      </div>
                      <div className="single-check">
                        <i className="far fa-check-circle" /> <span>Laoreet dolore niacin sodium glutimate</span>
                      </div>
                      <div className="single-check">
                        <i className="far fa-check-circle" /> <span>Minim veniam sodium glutimate nostrud</span>
                      </div>
                    </div>
                  </div>
                </div>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Qui facere architecto obcaecati quam
                  temporibus aut sunt, perferendis mollitia nisi, vel hic nostrum? Numquam eos autem vel rem minima sint
                  natus, voluptatem voluptatum quia nulla fugiat reprehenderit porro, harum fuga? Neque explicabo
                  voluptatem expedita consectetur in, sunt nisi non id doloremque.
                </p>
              </article>
              <div className="blog-info">
                <div className="blog-tags">
                  <div className="tags-title">tags:</div>
                  <div className="blog-tags__list">
                    <a href="#">Service</a> <a href="#">Hosting</a> <a href="#">Vps</a> <a href="#">Reseller</a>
                  </div>
                </div>
                <div className="blog-share">
                  <div className="share">Share:</div>
                  <div className="social__media--list">
                    <a href="#" className="media">
                      <i className="fa-brands fa-facebook-f" />
                    </a>{" "}
                    <a href="#" className="media">
                      <i className="fa-brands fa-instagram" />
                    </a>{" "}
                    <a href="#" className="media">
                      <i className="fa-brands fa-linkedin" />
                    </a>{" "}
                    <a href="#" className="media">
                      <i className="fa-brands fa-twitter" />
                    </a>{" "}
                    <a href="#" className="media">
                      <i className="fa-brands fa-behance" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="blog-author">
                <div className="blog-author__info">
                  <div className="author-image">
                    <img src="/assets/images/blog/author.jpg" alt="" />
                  </div>
                  <div className="author-content">
                    <a href="#">Maria Sara Khan</a>
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempora, temporibus?</p>
                    <div className="social__media--list">
                      <a href="#" className="media">
                        <i className="fa-brands fa-facebook-f" />
                      </a>{" "}
                      <a href="#" className="media">
                        <i className="fa-brands fa-instagram" />
                      </a>{" "}
                      <a href="#" className="media">
                        <i className="fa-brands fa-linkedin" />
                      </a>{" "}
                      <a href="#" className="media">
                        <i className="fa-brands fa-twitter" />
                      </a>{" "}
                      <a href="#" className="media">
                        <i className="fa-brands fa-behance" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="blog-comment mb-5 mb-lg-0">
                <div className="blog-comment__template">
                  <h4>Share your opinion here !</h4>
                  <form action="#" className="comment-template">
                    <div className="input-area">
                      <input type="text" placeholder="Enter your name" required />{" "}
                      <input type="text" placeholder="Enter your email" required />
                    </div>
                    <div className="input-area-full">
                      <input type="text" placeholder="Enter your Subject" required />
                    </div>
                    <textarea name="msg" className="input-area-full w-full" placeholder="Enter Your Message" />{" "}
                    <button className="rts-btn rts-btn-secondary w-auto" type="submit">
                      Submit Review
                    </button>
                  </form>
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
      {/* BLOG DETAILS END */} {/* BLOG END */} {/* FOOTER AREA */}
      <Footer />
    </>
  );
}
