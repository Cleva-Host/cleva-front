import type { Metadata } from "next";
import { BodyClass } from "@/components/layout/BodyClass";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Cleva - Cookies Policy",
  description: "Your Ultimate Solution for Web Hosting, Domains, and Reseller Services",
  path: "/cookies",
});

export default function CookiesPage() {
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
              <div className="rts-hosting-banner rts-hosting-banner__content about__banner">
                <span className="starting__price" data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                  Cookies
                </span>
                <h1 className="banner-title" data-sal="slide-down" data-sal-delay="200" data-sal-duration="800">
                  Cookies Policy
                </h1>
                <p className="slogan" data-sal="slide-down" data-sal-delay="300" data-sal-duration="800">
                  We are committed to protecting and respecting your privacy. Please read our privacy policy.
                </p>
              </div>
              <div className="rts-hosting-banner__image about">
                <img src="/assets/images/cookies.jpg.php" width="562" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* shared hosting banner end */} {/* privacy policy */}
      <div className="privacy-policy pt--120">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10 col-xl-9">
              <div className="privacy-policy__wrapper">
                <h2 className="fw-bold">Cookies Policy for Cleva</h2>
                <p>
                  <strong>Last Updated:</strong> 22/08/2024
                </p>
                <p>
                  This Cookies Policy explains how <strong>Cleva</strong> ("we," "our," or "us") uses cookies and
                  similar tracking technologies when you visit our website and use our services. By using our website,
                  you agree to the use of cookies as described in this policy.
                </p>
                <h4>1. What Are Cookies?</h4>
                <p>
                  Cookies are small text files that are stored on your device (computer, tablet, or mobile) when you
                  visit a website. They help the website remember your preferences, enhance your user experience, and
                  track your activities on the site.
                </p>
                <h4>2. How We Use Cookies</h4>
                <p>Cleva uses cookies for a variety of purposes, including:</p>
                <ul>
                  <li>
                    <strong>Affiliation Tracking:</strong> We use cookies to track affiliate referrals for a period of
                    90 days. This allows us to reward affiliates for referrals and monitor the effectiveness of our
                    affiliate program.
                  </li>
                  <li>
                    <strong>User Preferences:</strong> Cookies help us remember your settings and preferences so that
                    you have a more personalized experience on our website.
                  </li>
                  <li>
                    <strong>Performance and Analytics:</strong> We use cookies to analyze how visitors interact with our
                    website, helping us improve the overall performance and functionality of our services.
                  </li>
                  <li>
                    <strong>Advertising and Marketing:</strong> Cookies may be used to deliver relevant ads to you and
                    measure the effectiveness of our marketing campaigns.
                  </li>
                </ul>
                <h4>3. Types of Cookies We Use</h4>
                <p>We use the following types of cookies on our website:</p>
                <ul>
                  <li>
                    <strong>Session Cookies:</strong> These are temporary cookies that expire when you close your
                    browser. They help us provide essential functions on our website during your visit.
                  </li>
                  <li>
                    <strong>Persistent Cookies:</strong> These cookies remain on your device for a set period of time or
                    until you delete them. We use persistent cookies to remember your preferences and track your
                    activity for affiliation purposes. Our affiliation cookies last for 90 days.
                  </li>
                  <li>
                    <strong>Third-Party Cookies:</strong> We may allow third-party service providers, such as analytics
                    or advertising partners, to set cookies on our website to assist us in delivering services and
                    advertising to you.
                  </li>
                </ul>
                <h4>4. Managing Cookies</h4>
                <p>
                  You can control and manage cookies in various ways. Most browsers allow you to refuse or delete
                  cookies through your settings. However, please note that disabling cookies may affect your ability to
                  use certain features of our website.
                </p>
                <p>
                  To learn more about managing cookies, you can visit the help pages of your browser or consult external
                  resources like{" "}
                  <a href="https://www.allaboutcookies.org/" target="_blank" rel="noopener noreferrer">
                    All About Cookies
                  </a>
                  .
                </p>
                <h4>5. Changes to This Cookies Policy</h4>
                <p>
                  We may update this Cookies Policy from time to time to reflect changes in our practices. Any updates
                  will be posted on this page with a new "Last Updated" date. We encourage you to review this policy
                  periodically to stay informed about our use of cookies.
                </p>
                <h4>6. Contact Us</h4>
                <p>If you have any questions about this Cookies Policy, please contact us at:</p>
                <address>
                  <strong>Cleva</strong>
                  <br /> Email: <a href="mailto:support@clevahost.com">support@clevahost.com</a>
                  <br /> Address: Dhaka, Bangladesh
                  <br /> Phone: <a href="tel:+18001234567">+1 (800) 123-4567</a>
                </address>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* privacy policy end */} {/* CLEVA CTA */}
      <div className="rts-cta-two shared-page-bg pt--120">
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
      </div>
      {/* CLEVA CTA END */} {/* FOOTER AREA */}
      <Footer />
    </>
  );
}
