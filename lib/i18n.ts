// Minimal i18n layer: a single dictionary keyed by dot-path, with each leaf
// carrying both the ES and EN copy. Consumers read via `useLanguage().t()`
// which resolves the path for the active language. Keeping it flat and
// co-located (rather than adding a dependency like next-intl) keeps the
// project tiny and makes the strings easy to audit.
export type Lang = "es" | "en";

export const LANGUAGES: Lang[] = ["es", "en"];
export const DEFAULT_LANG: Lang = "en";

type Leaf = Record<Lang, string>;
type Node = Leaf | { [key: string]: Node };

function isLeaf(node: Node): node is Leaf {
  return typeof (node as Leaf).es === "string";
}

export const DICT = {
  picker: {
    season: { es: "Season", en: "Season" },
    language: { es: "Language", en: "Language" },
  },
  seasons: {
    spring: { es: "Spring", en: "Spring" },
    summer: { es: "Summer", en: "Summer" },
    autumn: { es: "Autumn", en: "Autumn" },
    winter: { es: "Winter", en: "Winter" },
  },
  nav: {
    aria: { es: "Sections", en: "Sections" },
    home: { es: "Home", en: "Home" },
    stack: { es: "Stack", en: "Stack" },
    experience: { es: "Journey", en: "Journey" },
    project: { es: "Project", en: "Project" },
    contact: { es: "Contact", en: "Contact" },
  },
  header: {
    availability: {
      es: "Open to opportunities",
      en: "Open to opportunities",
    },
  },
  hero: {
    greeting: { es: "Hi, I am", en: "Hi, I am" },
    roleLine: {
      es: "AI/ML Developer & Full-Stack Engineer.",
      en: "AI/ML Developer & Full-Stack Engineer.",
    },
    tagline: {
      es: "Building intelligent systems with RAG, LangChain, and FastAPI.",
      en: "Building intelligent systems with RAG, LangChain, and FastAPI.",
    },
    cv: { es: "Download CV", en: "Download CV" },
    hire: { es: "Contact me", en: "Contact me" },
    scroll: { es: "Scroll to explore", en: "Scroll to explore" },
    keysHint: {
      es: "· hover over the keys",
      en: "· hover over the keys",
    },
  },
  stack: {
    title: { es: "Tech Stack", en: "Tech Stack" },
    hint: {
      es: "(hint: hover over a key)",
      en: "(hint: hover over a key)",
    },
    hintMobile: {
      es: "The tools I build with.",
      en: "The tools I build with.",
    },
  },
  experience: {
    title: { es: "Journey", en: "Journey" },
    subtitle: {
      es: "Education, certifications, and the path so far.",
      en: "Education, certifications, and the path so far.",
    },
  },
  projects: {
    kicker: { es: "project", en: "project" },
    viewMore: { es: "View more", en: "View more" },
    openSite: { es: "Visit site", en: "Visit site" },
    viewCode: { es: "View code", en: "View code" },
    close: { es: "Close", en: "Close" },
    stackLabel: { es: "Stack", en: "Stack" },
    overview: { es: "Overview", en: "Overview" },
  },
  contact: {
    kicker: { es: "contact", en: "contact" },
    title: { es: "Let's connect?", en: "Let's connect?" },
    body: {
      es: "If what you've seen interests you, feel free to reach out. I'm always open to collaborating on AI/ML projects.",
      en: "If what you've seen interests you, feel free to reach out. I'm always open to collaborating on AI/ML projects.",
    },
    copyEmail: { es: "Copy email", en: "Copy email" },
    openMail: { es: "Open mailto", en: "Open mailto" },
    github: { es: "GitHub", en: "GitHub" },
    linkedin: { es: "LinkedIn", en: "LinkedIn" },
    youtube: { es: "YouTube", en: "YouTube" },
    emailToast: { es: "Email copied", en: "Email copied" },
    footer: {
      es: "© 2026 Phani Kumar Varre. All rights reserved.",
      en: "© 2026 Phani Kumar Varre. All rights reserved.",
    },
  },
  keyboard: {
    taglines: {
      python: {
        es: "My primary weapon. From ML models to APIs.",
        en: "My primary weapon. From ML models to APIs.",
      },
      javascript: {
        es: "Making things interactive on the web.",
        en: "Making things interactive on the web.",
      },
      html5: {
        es: "The foundation of every web page.",
        en: "The foundation of every web page.",
      },
      css: {
        es: "Turning layouts into something worth looking at.",
        en: "Turning layouts into something worth looking at.",
      },
      react: {
        es: "Components all the way down.",
        en: "Components all the way down.",
      },
      nextdotjs: {
        es: "Full-stack React with SSR and routing.",
        en: "Full-stack React with SSR and routing.",
      },
      fastapi: {
        es: "Fast, async, and built for production APIs.",
        en: "Fast, async, and built for production APIs.",
      },
      docker: {
        es: "Same on my machine, same in production.",
        en: "Same on my machine, same in production.",
      },
      git: {
        es: "Version control and time travel for code.",
        en: "Version control and time travel for code.",
      },
      postman: {
        es: "Testing and debugging APIs the right way.",
        en: "Testing and debugging APIs the right way.",
      },
      postgresql: {
        es: "The reliable database that just works.",
        en: "The reliable database that just works.",
      },
      mongodb: {
        es: "Flexible NoSQL for unstructured data.",
        en: "Flexible NoSQL for unstructured data.",
      },
      qdrant: {
        es: "Vector database for semantic search and RAG.",
        en: "Vector database for semantic search and RAG.",
      },
      huggingface: {
        es: "Open-source AI models, embeddings, and inference.",
        en: "Open-source AI models, embeddings, and inference.",
      },
      langchain: {
        es: "Orchestrating LLM workflows and RAG pipelines.",
        en: "Orchestrating LLM workflows and RAG pipelines.",
      },
    },
  },
} as const satisfies Record<string, Node>;

// Resolve a dotted path in the dictionary for a given language.
export function translate(path: string, lang: Lang): string {
  const parts = path.split(".");
  let ref: Node = DICT as unknown as Node;
  for (const p of parts) {
    if (isLeaf(ref)) return path;
    ref = (ref as { [key: string]: Node })[p];
    if (ref === undefined) return path;
  }
  if (isLeaf(ref)) return ref[lang] ?? ref.es ?? path;
  return path;
}
