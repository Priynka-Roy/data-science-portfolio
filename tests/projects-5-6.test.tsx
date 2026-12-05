import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import { projects } from "@/content/projects";
import { CaseStudy } from "@/components/CaseStudy";
import { generateMetadata, generateStaticParams } from "@/app/projects/[slug]/page";
import sitemap from "@/app/sitemap";
import originalHashes from "./fixtures/original-project-hashes.json";

vi.mock("next/image", () => ({
  default: ({ fill, preload, ...props }: React.ImgHTMLAttributes<HTMLImageElement> & { fill?: boolean; preload?: boolean }) => {
    void fill; void preload;
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...props} alt={props.alt ?? ""} />;
  },
}));

const expected = [
  { slug: "survivalcare", name: "SurvivalCare", repo: "Clinical-Survival-Analysis-and-Prognostic-Modeling", live: "https://survivalcare-priynka-roy.streamlit.app/" },
  { slug: "aeroinsight-bi", name: "AeroInsight BI", repo: "Airline-Operations-and-Flight-Analytics", live: "https://app.powerbi.com/view?r=eyJrIjoiMDlhODAwNTUtNDlkNC00MjQ1LThlNWYtOTEwY2VjM2UxNWI5IiwidCI6ImU3ODg5YmJkLTdjZDgtNGVlZS05ZDA3LTE4ZDA1ZjlmNDhjMSIsImMiOjh9&pageName=overview" },
];

describe("Source-backed expansion to six projects", () => {
  it("preserves every field of the original four project records", () => {
    expect(projects).toHaveLength(6);
    expect(projects.slice(0, 4).map(project => ({ slug: project.slug,
      sha256: createHash("sha256").update(JSON.stringify(project)).digest("hex") }))).toEqual(originalHashes);
    expect(projects.map(p => p.slug)).toEqual([
      "industrialguard-ai", "enertwin-ai", "creditrisk-ai", "actuarylab-ai", "survivalcare", "aeroinsight-bi",
    ]);
    expect(new Set(projects.map(p => p.slug)).size).toBe(6);
  });

  it.each(expected)("renders $name with correct destinations, evidence and existing architecture", async (item) => {
    const project = projects.find(p => p.slug === item.slug)!;
    expect(project.github).toBe(`https://github.com/Priynka-Roy/${item.repo}`);
    expect(project.live).toBe(item.live);
    const { container } = render(<CaseStudy project={project} />);
    expect(screen.getByRole("heading", {level: 1})).toHaveTextContent(item.name);
    expect(screen.getByRole("region", {name: "Project at a Glance"})).toBeInTheDocument();
    expect(screen.getByRole("link", {name: "All projects"})).toHaveAttribute("href", "/#projects");
    expect(screen.getAllByRole("link", {name: /Open live app/})[0]).toHaveAttribute("href", item.live);
    expect(screen.getAllByRole("table").length).toBeGreaterThanOrEqual(2);
    for (const image of container.querySelectorAll("img")) {
      expect(image.alt.length).toBeGreaterThan(30);
      expect(existsSync(`public${image.getAttribute("src")}`)).toBe(true);
    }
    for (const link of container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
      expect(container.querySelector(link.getAttribute("href")!)).not.toBeNull();
    }
    for (const source of project.sources) {
      expect(new URL(source.url).protocol).toBe("https:");
      if (source.url.startsWith("https://github.com/")) {
        expect(source.url).toMatch(new RegExp(`^${project.github}/blob/[a-f0-9]{40}/`));
      }
    }
    const result = await axe.run(container, {rules: {"color-contrast": {enabled: false}}});
    expect(result.violations.map(({id}) => id)).toEqual([]);
  });

  it.each(expected)("generates $slug routes, canonical metadata and sitemap entries", async (item) => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://data-science-portfolio-olive.vercel.app");
    try {
      expect(generateStaticParams()).toHaveLength(6);
      expect(generateStaticParams()).toContainEqual({slug:item.slug});
      const metadata = await generateMetadata({params: Promise.resolve({slug:item.slug})});
      expect(metadata.title).toContain(item.name);
      expect(metadata.description).toBe(projects.find(p=>p.slug===item.slug)!.summary);
      const url = `https://data-science-portfolio-olive.vercel.app/projects/${item.slug}`;
      expect(metadata.alternates?.canonical).toBe(url);
      expect(metadata.openGraph).toMatchObject({url});
      expect(sitemap()).toHaveLength(7);
      expect(sitemap().map(entry=>entry.url)).toContain(url);
    } finally { vi.unstubAllEnvs(); }
  });

  it("retains the clinical endpoint, current numerical findings and interpretation limits", () => {
    const clinical = projects.find(p=>p.slug==="survivalcare")!;
    const text = JSON.stringify(clinical);
    for (const phrase of ["299", "387", "recurrence or death", "0.9156", "0.6426", "0.4916", "0.8917–0.9344", "0.6033–0.6791", "0.4458–0.5358", "2.624", "1.568–4.393", "1.561", "1.395–1.748", "0.686", "0.533–0.882", "0.00215", "age and grade", "0.9480", "0.9585"]) {
      expect(text).toContain(phrase);
    }
    expect(clinical.limitations.join(" ")).toMatch(/Constant hazard ratios have limited interpretation/);
    expect(clinical.limitations.join(" ")).toMatch(/not causal treatment effects/);
    expect(text).toContain("R is the primary analytical language");
    expect(text).toContain("separate implementation");
    expect(text).not.toMatch(/Random Survival Forest|Brier score|C-index|RMST/);
  });

  it("retains airline denominator contracts and distinguishes native BI from its companion", () => {
    const aviation = projects.find(p=>p.slug==="aeroinsight-bi")!;
    const text = JSON.stringify(aviation);
    for (const phrase of ["7,001,619", "102,876", "19,258", "6,879,484", "5,344,846", "77.69%", "34", "240", "Power Query", "DAX", "star-schema", "Reporting Carrier", "Marketing Carrier", "One completed flight", "exactly 15 minutes", "not host a native PBIX report", "published native Power BI Service report", "The public Publish to web report opens without Microsoft sign-in or a Power BI license"]) {
      expect(text).toContain(phrase);
    }
    expect(aviation.card.tags[0]).toBe("Power BI");
    expect(text).not.toContain("Airline-Operations-and-Flight-Delay-Analytics");
  });

  it("ships authentic lossless previews with documented capture dimensions", () => {
    const manifest = JSON.parse(readFileSync("docs/PROJECTS_5_6_IMAGES.json", "utf8")) as {output:string; width:number; height:number; source_bytes:number; output_bytes:number}[];
    expect(manifest).toHaveLength(4);
    for (const image of manifest) {
      expect(existsSync(image.output)).toBe(true);
      expect(image.width).toBeGreaterThanOrEqual(1200);
      expect(image.height).toBeGreaterThan(600);
      expect(image.output_bytes).toBeGreaterThan(10000);
      expect(readFileSync(image.output).length).toBe(image.output_bytes);
    }
  });
});
