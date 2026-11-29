import type { Metadata } from "next";
import { BodyClass } from "@/components/layout/BodyClass";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Maintenance - Cleva",
  description: "Your Ultimate Solution for Web Hosting, Domains, and Reseller Services",
  path: "/maintenance",
});

export default function MaintenancePage() {
  return (
    <>
      <BodyClass className="maintenance-home" />
      <div className="rts-error-section maintenance">
        <div className="section-inner">
          <img src="/assets/images/maintenance.svg" width="600" alt="" />
          <div className="wrapper-para mt--0">
            <h3 className="title">Server is Under Maintenance</h3>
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
