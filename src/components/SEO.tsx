export default function SEO() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Md Nasir Khan",
    url: "https://mnkkhan77.github.io/",
    sameAs: [
      "https://github.com/mnkkhan77",
      "https://linkedin.com/in/mnkkhan77",
    ],
    jobTitle: "Full Stack Engineer",
    knowsAbout: [
      "Java",
      "Spring Boot",
      "React",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "AWS",
      "RAG",
      "LangChain",
    ],
    worksFor: {
      "@type": "Organization",
      name: "Open to full-time roles (immediate joiner)",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema, null, 2) }}
    />
  );
}
