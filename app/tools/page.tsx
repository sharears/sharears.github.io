import type { Metadata } from "next";
import InternalNav from "../internal-nav";
import InternalPageHeader from "../internal-page-header";
import EducationalTools from "../educational-tools";

export const metadata: Metadata = {
  title: "Educational Tools | Sharear Saon",
  description: "Explore RNA Explorer and the Biochemistry Learning Platform, interactive resources for molecular science education.",
};

export default function ToolsPage() {
  return (
    <>
      <InternalNav current="Educational Tools" />
      <InternalPageHeader title="Educational Tools" />
      <main>
        <EducationalTools variant="directory" />
      </main>
    </>
  );
}
