export const researchTopics = [
  {
    id: 'supply-chain-security',
    title: 'Software Supply Chain Security',
    problem:
      'Modern software is assembled through interconnected ecosystems, automation platforms, and third-party artifacts. This creates security risks that are difficult to observe, attribute, and prioritize.',
    effort:
      'I study how to identify, model, and assess risks in software supply chains, with emphasis on CI/CD automation, software metadata, and ecosystem-level security practices.',
    publicationIds: ['tosem-2025-directions', 'score-2022-actions', 'quatic-2022-risk'],
  },
  {
    id: 'reproducible-builds',
    title: 'Reproducible Builds',
    problem:
      'Software artifacts often cannot be rebuilt bit-for-bit from their source and declared build environment, which weakens transparency and independent verification.',
    effort:
      'I investigate reproducible packaging practices in open-source ecosystems and the technical or social factors that prevent reliable rebuilds.',
    publicationIds: ['icse-2025-reproducible-packaging'],
  },
  {
    id: 'dependency-debloating',
    title: 'Dependency Bloating and Software Debloating',
    problem:
      'Software often ships as a black box containing or referencing more resources than it actually needs, increasing maintenance and security exposure.',
    effort:
      'I explore dependency modeling and debloating strategies that help developers understand what is included in software artifacts and reduce unnecessary attack surface.',
    publicationIds: ['acns-2025-sbom-python', 'trustcom-2024-sbom-tools'],
  },
  {
    id: 'ai-security-analysis',
    title: 'AI-Assisted Security Analysis',
    problem:
      'Security analysts need scalable techniques to inspect code, configurations, and distributed systems without losing context or explainability.',
    effort:
      'I study how AI-based methods can support vulnerability analysis, code understanding, and attack detection in software systems.',
    publicationIds: ['fgcs-2025-js-deobfuscation', 'iccsa-2025-ddos'],
  },
];

export const collaborationStatement =
  'I am open to collaborations on software supply chain security, reproducible builds, dependency analysis, and adjacent software security topics.';
