import type { Publication } from "../types";

// Sourced from Frehser_CV/tailored_resumes/main_uni.tex (Education +
// Research & Publications) and the AMIR Lab SOP. Ordered by recency and
// venue status so MSc/PhD readers see the pipeline at a glance.
export const publications: Publication[] = [
  {
    title: "A Trilingual Contrastive Corpus and Parameter-Efficient Recipe for Romanized Bengali Retrieval",
    authorship: "First author",
    venue: "Language Resources and Evaluation (Springer Nature)",
    year: "2026",
    status: "under-review",
    statusNote: "Under review",
    summary:
      "LoRA fine-tuned multilingual-e5-small (1% parameters updated, MNRL loss) on a self-built 2.4M-pair Bangla / Banglish / English corpus.",
    detail:
      "MRR@10 of 0.890 on Banglish and 0.981 cross-script (up from 0.50), beating BGE-M3, LaBSE, and Embedding Gemma on code-mixed Bengali retrieval.",
    tags: ["Low-resource NLP", "Contrastive learning", "LoRA", "Multilingual retrieval"],
    links: [
      { label: "Demo", href: "https://huggingface.co/spaces/istiaqfuad/triBne-e5-small-demo" },
      { label: "GitHub", href: "https://github.com/istiaqfuad/triBne-e5" },
    ],
    accent: "var(--color-teal)",
  },
  {
    title: "Source-Free Information-Maximization Test-Time Adaptation for Motor-Imagery EEG Decoding",
    authorship: "First author · B.Sc. thesis",
    venue: "29th IEEE ICCIT, Cox's Bazar",
    year: "Dec 2026",
    status: "accepted",
    statusNote: "Accepted for presentation",
    summary:
      "Covariance alignment plus SHOT loss adapts only 176 batch-norm parameters of a 34k-parameter EEGNet-style decoder at test time.",
    detail:
      "68.1% cross-subject accuracy on BCI Competition IV-2a/b with sub-second adaptation and millisecond-level CPU inference.",
    tags: ["BCI / EEG", "Test-time adaptation", "Signal processing"],
    links: [{ label: "GitHub", href: "https://github.com/istiaqfuad/eegnet-v2" }],
    accent: "var(--color-violet)",
  },
  {
    title: "A Translation Map and Research Agenda for Multi-Brain EEG Hyperscanning in Motor Imagery Decoding",
    authorship: "Second author",
    venue: "9th IEEE ICRPSET, Rajshahi",
    year: "Dec 2026",
    status: "accepted",
    statusNote: "Accepted for presentation",
    summary:
      "Maps inter-brain synchronization into a signal / feature / decision / graph fusion taxonomy across six tiered architectures.",
    detail:
      "Specifies a negative-control protocol to separate genuine dyadic coupling from plain ensembling gains.",
    tags: ["Hyperscanning", "Research agenda", "BCI"],
    links: [],
    accent: "var(--color-amber)",
  },
];

export const researchInterests: string[] = [
  "Low-resource NLP",
  "Multilingual retrieval",
  "Parameter-efficient fine-tuning",
  "EEG / BCI decoding",
  "Test-time adaptation",
  "Grounded RAG",
];

export const thesis = {
  title: "Source-Free Test-Time Adaptation for Motor-Imagery EEG Decoding",
  program: "B.Sc. thesis · Dept. of CSE, University of Rajshahi",
  text: "A 34k-parameter EEGNet-style decoder where only 176 batch-norm parameters adapt at test time via label-free covariance alignment and SHOT information-maximization — 68.1% cross-subject accuracy on BCI Competition IV-2a/b. Written up as the first-author IEEE ICCIT 2026 paper above.",
};
