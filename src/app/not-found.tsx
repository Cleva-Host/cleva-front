import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page Not Found - Cleva" };

export default function NotFound() {
  return (
    <>
      <div className="rts-error-section">
        <div className="section-inner">
          <img src="/assets/images/error.png" alt="" />
          <div className="wrapper-para mt--45">
            <h3 className="title">Page Not Found</h3>
            <p className="disc">
              We're sorry, the page you requested could not be found <br /> please go back to the homepage
            </p>
            <a href="/" className="rts-btn btn__long btn-primary m-auto">
              Back to Home
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
