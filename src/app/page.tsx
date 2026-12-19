import { PortfolioClient } from "@/components/PortfolioClient";
import { portfolioData } from "@/data/portfolioData";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export default function Home() {
  const sameAs = [
    portfolioData.instagram,
    portfolioData.linkedinUrl,
    portfolioData.githubUrl,
  ].filter(Boolean);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolioData.name,
    url: siteUrl,
    image: `${siteUrl}${portfolioData.portrait}`,
    jobTitle: portfolioData.role,
    description: portfolioData.introduction,
    email: `mailto:${portfolioData.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Semarang",
      addressRegion: "Jawa Tengah",
      addressCountry: "ID",
    },
    alumniOf: portfolioData.education.map((edu) => ({
      "@type": "EducationalOrganization",
      name: edu.school,
    })),
    knowsAbout: portfolioData.skillGroups.flatMap((group) => group.items),
    sameAs,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PortfolioClient />
    </>
  );
}
