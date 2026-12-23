import { notFound } from "next/navigation";

// Any path under a language that no route matches lands here, so the
// localized not-found page renders inside the [lang] root layout.
export default function Missing() {
  notFound();
}
