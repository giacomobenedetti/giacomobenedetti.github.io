export const researchManifesto = [
  'Software supply-chain security is often approached through isolated findings: a dangerous configuration, a vulnerable dependency, or an unexpected build difference. The security relevance of those observations depends on their context and on how the different parts of the supply chain interact.',
  'I am interested in research that connects those observations to their context and builds stronger evidence about what can actually happen in a software supply chain. The topics below are areas I have worked on, would like to keep exploring, or see as natural directions for future collaborations.',
];

export const researchTopics = [
  {
    id: 'github-actions-security',
    title: 'GitHub Actions Security',
    problem:
      'GitHub Actions security analysis often identifies dangerous configurations and best-practice violations, but individual findings do not always correspond to exploitable vulnerabilities.',
    effort:
      'I am interested in how triggers, permissions, workflow steps, artifacts, caches, and platform mechanisms interact, and how techniques such as logical attack graphs, fuzz testing, and symbolic execution can reason about attacker reachability in CI/CD and infrastructure-as-code systems.',
    publicationIds: ['score-2022-actions', 'eurospw-2023-privilege', 'tosem-2025-directions'],
  },
  {
    id: 'formal-supply-chain-representation',
    title: 'Formal Representation of Software Supply Chains',
    problem:
      'Software supply-chain security properties emerge from interactions among dependencies, build systems, CI/CD pipelines, package repositories, provenance, and trust boundaries.',
    effort:
      'I am interested in abstractions that represent real-world software supply chains with enough precision to make security questions explicit and computable. This includes attack graphs, provenance models, and representations that help compare how trust moves across ecosystem boundaries.',
    publicationIds: ['quatic-2022-risk', 'tosem-2025-directions'],
  },
  {
    id: 'dependency-management',
    title: 'Dependency Management and Software Composition',
    problem:
      'Modern software depends on large and evolving dependency ecosystems. Managing those dependencies means understanding not only declared packages, but also transitive dependencies, generated metadata, bundled resources, and how tools report security exposure.',
    effort:
      'I am interested in dependency analysis, SBOM quality, vulnerability assessment, dependency bloating, and practical techniques that help developers understand what is included in their software and which parts of that composition matter for security.',
    publicationIds: ['acns-2025-sbom-python', 'trustcom-2024-sbom-tools'],
  },
  {
    id: 'reproducible-builds',
    title: 'Reproducible Builds',
    problem:
      'Reproducible builds allow independently produced builds of the same source code to be compared, but reproducibility is still far from universal in practice.',
    effort:
      'I am interested in the causes of build differences, including timestamps, environments, dependency resolution, build tools, and other nondeterminism. Semantically classifying benign differences can make unexplained differences more informative for security analysis.',
    publicationIds: ['icse-2025-reproducible-packaging'],
  },
];

export const collaborationStatement =
  'I am open to collaborations on software supply-chain security, CI/CD security testing, formal reasoning over software ecosystems, dependency management, reproducible builds, and adjacent software security topics.';
