import type { Metadata } from "next";
import { WhoisLookup } from "@/components/forms/WhoisLookup";
import { BodyClass } from "@/components/layout/BodyClass";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { parseWhoisParam } from "@/lib/domain";
import { DEFAULT_DESCRIPTION, pageMetadata } from "@/lib/metadata";

type Props = PageProps<"/whois-result">;

function pageTitle(domain: string): string {
  return domain ? `Whois Results for ${domain} - Cleva` : "Whois Lookup Results - Cleva";
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { domain } = parseWhoisParam((await searchParams).domain);
  return pageMetadata({ title: pageTitle(domain), description: DEFAULT_DESCRIPTION, path: "/whois-result" });
}

export default async function WhoisResultPage({ searchParams }: Props) {
  const { domain, status } = parseWhoisParam((await searchParams).domain);
  const description = domain ? `Showing WHOIS details for ${domain}` : "Enter a domain name to see its WHOIS details.";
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
                  WHOIS Lookup Results
                </h1>
                <p className="description" data-sal="slide-down" data-sal-delay="200" data-sal-duration="800">
                  {description}
                </p>
                <WhoisLookup domain={domain} status={status} showResult />
                <div className="banner-content-tag">
                  <p className="desc" data-sal-delay="400" data-sal-duration="800">
                    Looking for a new domain name? <a href="/domain-checker">Try domain checker</a>
                  </p>
                </div>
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
      {/* CLEVA CTA END */} {/* WHOIS LOOKUP JS */}
      {/* FOOTER AREA */}
      <Footer />
    </>
  );
}
