import Link from "./static-link";

const educationalTools = [
  {
    name: "RNA Explorer",
    href: "https://sharears.github.io/RNA_explorer/",
    short: "Explore RNA from its chemical building blocks to its three-dimensional structure through interactive, guided lessons.",
    description: "A browser-based learning and exploration environment that connects RNA chemistry, sequence, base pairing, and three-dimensional structure. Students can follow a guided learning path or use independent molecular drawing and structure workspaces.",
    features: [
      "Six guided learning stages, from building blocks to tertiary structure",
      "Interactive molecular drawing and base-pair exploration",
      "Secondary- and tertiary-structure visualization",
    ],
    classroom: "In biochemistry and molecular biology courses, students can compare nucleosides and nucleotides, investigate base pairing, and connect RNA sequence to secondary and tertiary structure.",
  },
  {
    name: "Biochemistry Learning Platform",
    href: "https://sharears.github.io/biochemistry-learning-platform/",
    short: "Learn biochemical concepts through interactive molecular models, calculators, guided lessons, and practice problems.",
    description: "A modular learning environment for undergraduate biochemistry, combining conceptual explanations with molecular visualization, interactive calculations, practice, and pathway exploration. The course outline is expanding as new topics are developed.",
    features: [
      "Guided lessons, interactive exercises, and self-assessment",
      "pH, amino acid, and molecular structure explorations",
      "Interactive glycolysis pathway with reaction and energy-accounting activities",
    ],
    classroom: "Students can predict amino acid charge as pH changes, explore molecular properties, and trace reactions through glycolysis. The activities can support in-class exercises, discussion, or independent review.",
  },
] as const;

type Variant = "home" | "teaching" | "directory";

export default function EducationalTools({ variant }: { variant: Variant }) {
  const detailed = variant === "directory";
  const id = variant === "teaching" ? "teaching-innovation" : variant === "home" ? "home-educational-tools" : "educational-tools-overview";
  const heading = variant === "teaching" ? "Teaching Innovation" : variant === "home" ? "Interactive Educational Tools" : "Explore the platforms";

  return (
    <section className={`educationalTools educationalTools--${variant}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="educationalToolsHeading">
        <div>
          <h2 id={`${id}-title`}>{heading}</h2>
          <p>{variant === "teaching"
            ? "I develop interactive digital resources to help students visualize molecular concepts, test their reasoning, and learn through guided exploration."
            : variant === "home"
              ? "Interactive learning resources for RNA structure and undergraduate biochemistry."
              : "Browser-based educational resources designed to make molecular concepts more visual, interactive, and accessible."}</p>
        </div>
        {!detailed && <Link className="educationalToolsOverviewLink" href="/tools" prefetch={true}>View educational tools <span aria-hidden="true">↗</span></Link>}
      </div>
      <div className="educationalToolsGrid">
        {educationalTools.map((tool) => (
          <article className="educationalToolCard" key={tool.name}>
            <h3>{tool.name}</h3>
            <p>{variant === "home" ? tool.short : tool.description}</p>
            {detailed && (
              <>
                <h4>Features</h4>
                <ul>{tool.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              </>
            )}
            {variant !== "home" && (
              <div className="educationalToolClassroom">
                <h4>Classroom applications</h4>
                <p>{tool.classroom}</p>
              </div>
            )}
            <a className="educationalToolLaunch" href={tool.href} target="_blank" rel="noopener noreferrer" aria-label={`Launch ${tool.name} (opens in a new tab)`}>
              Launch platform <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
