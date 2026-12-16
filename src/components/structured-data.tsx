import { site } from "@data/site";

export function StructuredData() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: site.owner,
      jobTitle: "Freelance Developer",
      url: site.url,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Nairobi",
        addressCountry: "KE",
      },
      knowsAbout: [
        "Web development",
        "Workflow automation",
        "Artificial intelligence",
        "Blockchain integration",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: site.name,
      description: site.description,
      url: site.url,
      email: site.email.includes(".TODO") ? undefined : site.email,
      areaServed: {
        "@type": "Country",
        name: "Kenya",
      },
      founder: {
        "@type": "Person",
        name: site.owner,
      },
      serviceType: [
        "Website design and development",
        "Workflow automation",
        "E-commerce development",
        "Blockchain integration",
      ],
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
