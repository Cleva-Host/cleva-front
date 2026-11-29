import type { Metadata } from "next";
import { DomainAvailability } from "@/components/forms/DomainAvailability";
import { BodyClass } from "@/components/layout/BodyClass";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { parseAvailabilityParams } from "@/lib/domain";
import { DEFAULT_DESCRIPTION, pageMetadata } from "@/lib/metadata";

type Props = PageProps<"/domain-availability">;

async function readParams({ searchParams }: Props) {
  const params = await searchParams;
  return parseAvailabilityParams(params.domain, params.tld);
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { fullDomain } = await readParams(props);
  const title = fullDomain ? `Availability for ${fullDomain} - Cleva` : "Domain Availability - Cleva";
  return pageMetadata({ title, description: DEFAULT_DESCRIPTION, path: "/domain-availability" });
}

export default async function DomainAvailabilityPage(props: Props) {
  const search = await readParams(props);
  const description = search.fullDomain
    ? `Results for ${search.fullDomain}`
    : "Enter a domain name to check its availability.";
  return (
    <>
      <BodyClass className="page-template template-resell" />
      {/* HEADER AREA */}
      <Navbar />
      {/* HEADER AREA END */} {/* HERO BANNER ONE */}
      <section className="rts-hero-three rts-hosting-banner rts-hero__one domain-checker-padding">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <div className="rts-hero__content domain">
                <h1 data-sal="slide-down" data-sal-delay="100" data-sal-duration="800">
                  Domain Availability
                </h1>
                <p className="description" data-sal="slide-down" data-sal-delay="200" data-sal-duration="800">
                  {description}
                </p>
                <DomainAvailability {...search} showResult />
              </div>
            </div>
          </div>
        </div>
        <div className="banner-shape-area">
          <img className="three" src="/assets/images/banner/banner-bg-element.svg" alt="" />
        </div>
      </section>
      {/* HERO BANNER ONE END */} {/* CLEVA CTA */}
      <div className="rts-cta-two shared-page-bg">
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
      {/* CLEVA CTA END */} {/* DOMAIN AVAILABILITY JS */}
      {/* FOOTER AREA */}
      <Footer />
    </>
  );
}
