import { profile, links, background } from "../data/profile.js";

const SITE = "https://victor-asenjo.github.io";
const ME = { "@id": `${SITE}/#victor` };
const abs = (path) => new URL(path, SITE).href;

export const person = {
  "@type": "Person",
  ...ME,
  name: profile.name,
  alternateName: [profile.fullName, "Victor Asenjo"],
  url: `${SITE}/`,
  image: abs("/victor-asenjo.jpg"),
  description: profile.description,
  jobTitle: profile.jobTitles,
  worksFor: [
    { "@type": "Organization", name: "Insira", url: links.insira },
    { "@type": "CollegeOrUniversity", name: "Universitat Politècnica de Catalunya (UPC)", url: links.upc },
  ],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universitat Politècnica de Catalunya (UPC)", url: links.upc },
  knowsAbout: ["Software engineering", "Artificial intelligence", "Model Context Protocol", "Drug discovery software", "Flutter", "Java", "Python"],
  knowsLanguage: ["es", "ca", "en"],
  address: { "@type": "PostalAddress", addressLocality: "Barcelona", addressCountry: "ES" },
  hasCredential: background
    .find((b) => b.title === "Certifications")
    .items.map((c) => ({ "@type": "EducationalOccupationalCredential", name: c.name, credentialCategory: "certificate", recognizedBy: { "@type": "Organization", name: "Oracle" } })),
  sameAs: [links.github, links.linkedin, links.play],
};

const breadcrumbs = (...trail) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});

const graph = (...nodes) => ({ "@context": "https://schema.org", "@graph": nodes });

export const homeSchema = () =>
  graph(
    { "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: profile.name, alternateName: "Victor Asenjo", inLanguage: "en", publisher: ME },
    { "@type": "ProfilePage", "@id": `${SITE}/#page`, url: `${SITE}/`, name: profile.title, isPartOf: { "@id": `${SITE}/#website` }, mainEntity: ME },
    person
  );

export const workSchema = (projects, description) =>
  graph(
    {
      "@type": "CollectionPage",
      url: abs("/work/"),
      name: "Work",
      description,
      author: ME,
      mainEntity: { "@type": "ItemList", itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: abs(p.url) })) },
    },
    breadcrumbs([profile.name, "/"], ["Work", "/work/"]),
    person
  );

export const projectSchema = (p) =>
  graph(
    {
      "@type": p.kindInfo.schema,
      name: p.name,
      description: p.description,
      url: abs(p.url),
      image: abs(`/og/${p.slug}.jpg`),
      applicationCategory: p.category ?? p.kindInfo.category,
      operatingSystem: p.runsOn.filter((r) => r !== "Telegram").map((r) => (r === "Web" ? "Any" : r)).join(", "),
      author: ME,
      creator: ME,
      ...(p.kind === "platform" ? {} : { offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" } }),
      ...(p.links.play || p.links.download ? { downloadUrl: p.links.play ?? p.links.download } : {}),
      sameAs: Object.values(p.links).filter(Boolean),
    },
    breadcrumbs([profile.name, "/"], ["Work", "/work/"], [p.name, p.url]),
    person
  );
