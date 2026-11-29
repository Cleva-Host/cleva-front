import type { Metadata } from "next";
import { BodyClass } from "@/components/layout/BodyClass";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Cleva - Terms of Service",
  description: "Your Ultimate Solution for Web Hosting, Domains, and Reseller Services",
  path: "/tos",
});

export default function TosPage() {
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
                  Terms
                </span>
                <h1 className="banner-title" data-sal="slide-down" data-sal-delay="200" data-sal-duration="800">
                  Terms of Service
                </h1>
                <p className="slogan" data-sal="slide-down" data-sal-delay="300" data-sal-duration="800">
                  We are committed to protecting and respecting your privacy. Please read our privacy policy.
                </p>
              </div>
              <div className="rts-hosting-banner__image about">
                <img src="/assets/images/terms.jpg.php" width="562" alt="" />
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
                <h2 className="fw-bold">Terms of Service for Cleva</h2>
                <p>
                  <strong>Last Updated:</strong>
                  22/08/2024
                </p>
                <p>
                  Welcome to <strong>Cleva</strong>. By using our website and services, you agree to the following terms
                  and conditions. Please read them carefully.
                </p>
                <h4>1. Acceptance of Terms</h4>
                <p>
                  By accessing and using the Cleva website and services, you agree to comply with and be bound by these
                  Terms of Service and our Privacy Policy. If you do not agree with these terms, please do not use our
                  services.
                </p>
                <h4>2. Changes to Terms</h4>
                <p>
                  We may modify these Terms of Service at any time. Any changes will be effective immediately upon
                  posting on our website. Your continued use of our services following any changes indicates your
                  acceptance of the new terms.
                </p>
                <h4>3. Eligibility</h4>
                <p>
                  You must be at least 18 years old to use our services. By using Cleva, you represent and warrant that
                  you meet this age requirement.
                </p>
                <h4>4. Account Registration</h4>
                <p>
                  To access certain features of our services, you may be required to create an account. You agree to
                  provide accurate and complete information when creating an account and to keep your account
                  information up to date.
                </p>
                <p>
                  You are responsible for maintaining the confidentiality of your account credentials and for any
                  activity that occurs under your account. Cleva is not liable for any loss or damage arising from your
                  failure to safeguard your account information.
                </p>
                <h4>5. Use of Services</h4>
                <p>
                  You agree to use Cleva's services in compliance with all applicable laws and regulations. You are
                  solely responsible for your use of our services and any content you post, upload, or share.
                </p>
                <p>
                  You agree not to use our services to engage in any illegal activities, infringe upon the rights of
                  others, or distribute harmful content such as viruses or malware.
                </p>
                <h4>6. Intellectual Property</h4>
                <p>
                  All content, trademarks, logos, and intellectual property provided on the Cleva website are the
                  property of Cleva or its licensors. You agree not to reproduce, distribute, or create derivative works
                  from our content without express written permission from Cleva.
                </p>
                <h4>7. Payment and Billing</h4>
                <p>
                  If you purchase any paid services from Cleva, you agree to pay all fees associated with those
                  services. All payments are non-refundable unless otherwise stated in our refund policy.
                </p>
                <p>
                  We reserve the right to change our pricing and billing practices at any time. Any changes to pricing
                  will be communicated to you in advance.
                </p>
                <h4>8. Termination</h4>
                <p>
                  Cleva reserves the right to suspend or terminate your account and access to our services at any time,
                  without notice, for conduct that we believe violates these Terms of Service or is harmful to our
                  users, us, or third parties.
                </p>
                <p>
                  Upon termination, your right to use our services will immediately cease, and we may delete any data
                  associated with your account.
                </p>
                <h4>9. Limitation of Liability</h4>
                <p>
                  To the maximum extent permitted by law, Cleva is not liable for any indirect, incidental, special,
                  consequential, or punitive damages, including but not limited to loss of profits, data, or use,
                  arising out of your use of our services.
                </p>
                <p>
                  In no event shall Cleva's total liability to you for all damages exceed the amount you have paid us in
                  the last twelve (12) months.
                </p>
                <h4>10. Disclaimer of Warranties</h4>
                <p>
                  Cleva provides its services "as is" and without any warranties of any kind, either express or implied.
                  We do not guarantee that our services will be uninterrupted, secure, or error-free.
                </p>
                <h4>11. Indemnification</h4>
                <p>
                  You agree to indemnify, defend, and hold harmless Cleva, its affiliates, and their respective
                  officers, directors, employees, and agents from and against any claims, liabilities, damages, losses,
                  or expenses arising out of your use of our services or your violation of these Terms of Service.
                </p>
                <h4>12. Governing Law</h4>
                <p>
                  These Terms of Service shall be governed by and construed in accordance with the laws of [Your
                  Jurisdiction], without regard to its conflict of law principles.
                </p>
                <p>
                  You agree to submit to the exclusive jurisdiction of the courts located in [Your Jurisdiction] for the
                  resolution of any disputes arising out of or related to these Terms of Service.
                </p>
                <h4>13. Contact Us</h4>
                <p>If you have any questions about these Terms of Service, please contact us at:</p>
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
