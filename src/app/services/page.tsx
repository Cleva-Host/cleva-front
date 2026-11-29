import type { Metadata } from "next";
import { BodyClass } from "@/components/layout/BodyClass";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Hosting Services - Cleva Premium Web Hosting",
  description: "Cleva Hosting Services - Web, VPS, Dedicated, Cloud, Reseller Hosting Solutions",
  path: "/services",
  ogTitle: "Hosting Services - Cleva",
  ogDescription: "Explore our complete range of hosting solutions for every business need",
  keywords: "Web Hosting, VPS Hosting, Dedicated Server, Cloud Hosting, Reseller Hosting",
});

export default function ServicesPage() {
  return (
    <>
      <BodyClass className="page-template" />
      {/* HEADER */}
      <Navbar />
      {/* HERO SECTION */}
      <section className="rts-hero-two rts-hero-two__bg">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-8 col-lg-10">
              <div className="rts-hero-two__content text-center">
                <h1 className="title">
                  Complete Hosting <span>Solutions</span>
                </h1>
                <p className="description">Choose the perfect hosting plan for your business</p>
              </div>
            </div>
          </div>
        </div>
        <div className="shape">
          <div className="shape__one">
            <img src="/assets/images/banner/banner__two__shape.svg" alt="" />
          </div>
        </div>
      </section>
      {/* SERVICES GRID */}
      <section className="rts-service-two cultured__white section__padding">
        <div className="container">
          <div className="row gy-30">
            {/* Shared Hosting */}
            <div className="col-lg-6 col-md-8">
              <div className="service-two">
                <div className="service-two__content">
                  <h6 className="sub__title">Most Popular</h6>
                  <h4 className="title">Shared Hosting</h4>
                  <p className="description">
                    Perfect for small businesses and blogs. Affordable, reliable, and easy to manage.
                  </p>
                  <a href="/shared-hosting" className="primary__btn btn__two">
                    Learn More
                  </a>
                </div>
                <div className="service-two__image">
                  <img src="/assets/images/service/two/service__icon_one.svg" alt="" />
                </div>
              </div>
            </div>
            {/* VPS Hosting */}
            <div className="col-lg-4 col-md-6">
              <div className="service-two-small">
                <div className="service-two-small__content">
                  <div className="service-icon">
                    <img src="/assets/images/service/two/vps.svg" height="45" width="52" alt="" />
                  </div>
                  <a href="/vps-hosting" className="service-title">
                    VPS Hosting
                  </a>
                  <p className="description">Dedicated resources and full control. Ideal for growing businesses.</p>
                  <a href="/vps-hosting" className="service-btn">
                    <i className="fa-regular fa-arrow-right" />
                  </a>
                </div>
              </div>
            </div>
            {/* Dedicated Server */}
            <div className="col-lg-4 col-md-6">
              <div className="service-two-small">
                <div className="service-two-small__content">
                  <div className="service-icon">
                    <img src="/assets/images/service/two/dedicated.svg" height="45" width="52" alt="" />
                  </div>
                  <a href="/dedicated-hosting" className="service-title">
                    Dedicated Hosting
                  </a>
                  <p className="description">Maximum performance and power. For enterprise-level needs.</p>
                  <a href="/dedicated-hosting" className="service-btn">
                    <i className="fa-regular fa-arrow-right" />
                  </a>
                </div>
              </div>
            </div>
            {/* Cloud Hosting */}
            <div className="col-lg-4 col-md-6">
              <div className="service-two-small">
                <div className="service-two-small__content">
                  <div className="service-icon">
                    <img src="/assets/images/service/two/cloud.svg" height="45" width="52" alt="" />
                  </div>
                  <a href="/cloud-hosting" className="service-title">
                    Cloud Hosting
                  </a>
                  <p className="description">Scalable infrastructure with unlimited resources as you grow.</p>
                  <a href="/cloud-hosting" className="service-btn">
                    <i className="fa-regular fa-arrow-right" />
                  </a>
                </div>
              </div>
            </div>
            {/* WordPress Hosting */}
            <div className="col-lg-4 col-md-6">
              <div className="service-two-small">
                <div className="service-two-small__content">
                  <div className="service-icon">
                    <img src="/assets/images/service/two/ecommerce.svg" height="45" width="52" alt="" />
                  </div>
                  <a href="/wordpress-hosting" className="service-title">
                    WordPress Hosting
                  </a>
                  <p className="description">Optimized specifically for WordPress performance and speed.</p>
                  <a href="/wordpress-hosting" className="service-btn">
                    <i className="fa-regular fa-arrow-right" />
                  </a>
                </div>
              </div>
            </div>
            {/* Reseller Hosting */}
            <div className="col-lg-4 col-md-6">
              <div className="service-two-small">
                <div className="service-two-small__content">
                  <div className="service-icon">
                    <img src="/assets/images/service/two/cloud-2.svg" height="45" width="52" alt="" />
                  </div>
                  <a href="/reseller-hosting" className="service-title">
                    Reseller Hosting
                  </a>
                  <p className="description">Start your hosting business with our white-label solutions.</p>
                  <a href="/reseller-hosting" className="service-btn">
                    <i className="fa-regular fa-arrow-right" />
                  </a>
                </div>
              </div>
            </div>
            {/* Email Hosting */}
            <div className="col-lg-4 col-md-6">
              <div className="service-two-small">
                <div className="service-two-small__content">
                  <div className="service-icon">
                    <img src="/assets/images/service/two/email.svg" height="45" width="52" alt="" />
                  </div>
                  <a href="/business-mail" className="service-title">
                    Email Hosting
                  </a>
                  <p className="description">Professional business email with advanced security features.</p>
                  <a href="/business-mail" className="service-btn">
                    <i className="fa-regular fa-arrow-right" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* FEATURES SECTION */}
      <section className="cultured__white section__padding">
        <div className="container">
          <div className="row justify-content-center mb--40">
            <div className="col-xl-8">
              <div className="rts-section text-center">
                <h2 className="rts-section__title">Why Choose Cleva?</h2>
                <p className="rts-section__description">Industry-leading features across all hosting plans</p>
              </div>
            </div>
          </div>
          <div className="row g-30">
            <div className="col-lg-3 col-md-6">
              <div className="service-two-small">
                <div className="service-two-small__content">
                  <div className="service-icon">
                    <i className="fa-solid fa-rocket" />
                  </div>
                  <h4 className="service-title">Lightning Fast</h4>
                  <p className="description">SSD storage and optimized infrastructure for blazing-fast performance.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="service-two-small">
                <div className="service-two-small__content">
                  <div className="service-icon">
                    <i className="fa-solid fa-shield-check" />
                  </div>
                  <h4 className="service-title">Secure &amp; Safe</h4>
                  <p className="description">Advanced security, automatic backups, and DDoS protection included.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="service-two-small">
                <div className="service-two-small__content">
                  <div className="service-icon">
                    <i className="fa-solid fa-headset" />
                  </div>
                  <h4 className="service-title">Expert Support</h4>
                  <p className="description">24/7/365 support from our team of hosting specialists.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="service-two-small">
                <div className="service-two-small__content">
                  <div className="service-icon">
                    <i className="fa-solid fa-circle-check" />
                  </div>
                  <h4 className="service-title">99.9% Uptime</h4>
                  <p className="description">Guaranteed uptime backed by our SLA and redundant infrastructure.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CTA */}
      <div className="rts-cta-two cultured__white">
        <div className="container">
          <div className="row">
            <div className="rts-cta-two__wrapper">
              <div className="cta-content">
                <span>Ready to get started?</span>
                <h4>Find the perfect hosting solution</h4>
              </div>
              <div className="cta-btn">
                <a href="/pricing" className="contact__us rts-btn rts-btn-secondary">
                  view pricing
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* FOOTER */}
      <Footer />
    </>
  );
}
