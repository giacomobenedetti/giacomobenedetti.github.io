export type PublicationCategory = 'journals' | 'conferences' | 'workshops';

export type Publication = {
  id: string;
  category: PublicationCategory;
  topic: string;
  authors: string;
  title: string;
  venue: string;
  year: number;
  pdf?: string;
  resources?: { label: string; href: string }[];
  bibtex: string;
};

export const publicationCategories: Record<PublicationCategory, string> = {
  journals: 'Journals',
  conferences: 'Conferences',
  workshops: 'Workshops',
};

export const topicLabels: Record<string, string> = {
  'supply-chain-security': 'Supply Chain Security',
  'github-actions-security': 'GitHub Actions Security',
  'formal-supply-chain-representation': 'Formal Supply Chains',
  'dependency-management': 'Dependency Management',
  'reproducible-builds': 'Reproducible Builds',
  'dependency-debloating': 'Dependency Analysis',
  'ai-security-analysis': 'AI Security Analysis',
  'systems-security': 'Systems Security',
};

export const publications: Publication[] = [
  {
    id: 'fgcs-2025-js-deobfuscation',
    category: 'journals',
    topic: 'ai-security-analysis',
    authors: 'Giacomo Benedetti, Luca Caviglione, Carmela Comito, Alberto Falcone, Massimo Guarascio',
    title: 'Deobfuscation of JavaScript Code and Identification of Security Weaknesses Through Large Language Models',
    venue: 'Future Generation Computer Systems',
    year: 2025,
    pdf: 'https://doi.org/10.1016/j.future.2025.108318',
    bibtex: `@article{benedetti2025javascript,
  title = {Deobfuscation of JavaScript Code and Identification of Security Weaknesses Through Large Language Models},
  author = {Benedetti, Giacomo and Caviglione, Luca and Comito, Carmela and Falcone, Alberto and Guarascio, Massimo},
  journal = {Future Generation Computer Systems},
  year = {2025}
}`,
  },
  {
    id: 'tosem-2025-directions',
    category: 'journals',
    topic: 'supply-chain-security',
    authors:
      'Laurie Williams, Giacomo Benedetti, Sivana Hamer, Ranindya Paramitha, Imranur Rahman, Mahzabin Tamanna, Greg Tystahl, Nusrat Zahan, Patrick Morrison, Yasemin Acar, Michel Cukier, Christian Kästner, Alexandros Kapravelos, Dominik Wermke, William Enck',
    title: 'Research Directions in Software Supply Chain Security',
    venue: 'ACM Transactions on Software Engineering and Methodology',
    year: 2025,
    pdf: 'https://dl.acm.org/doi/pdf/10.1145/3714464',
    bibtex: `@article{williams2025supplychain,
  title = {Research Directions in Software Supply Chain Security},
  author = {Williams, Laurie and Benedetti, Giacomo and Hamer, Sivana and Paramitha, Ranindya and Rahman, Imranur and Tamanna, Mahzabin and Tystahl, Greg and Zahan, Nusrat and Morrison, Patrick and Acar, Yasemin and Cukier, Michel and Kästner, Christian and Kapravelos, Alexandros and Wermke, Dominik and Enck, William},
  journal = {ACM Transactions on Software Engineering and Methodology},
  year = {2025}
}`,
  },
  {
    id: 'eurospw-2025-edge-cloud',
    category: 'workshops',
    topic: 'systems-security',
    authors:
      'Luca Verderame, Giorgia Bolognesi, Enrico Pezzano, Massimiliano Rak, Alberto Falcone, Giacomo Benedetti, Massimo Guarascio, Luca Caviglione, Roberto Carbone, Roberto Doriguzzi-Corin, Maurizio Giacobbe, Giovanni Merlino, Antonio Puliafito, Massimiliano Baldo, Marino Miculan, Vincenzo Riccio, Massimo Ficco',
    title: 'From Edge to Cloud: Securing Distributed Containerized Applications',
    venue: 'IEEE European Symposium on Security and Privacy Workshops',
    year: 2025,
    pdf: 'https://doi.org/10.1109/EuroSPW67616.2025.00077',
    bibtex: `@inproceedings{verderame2025edgecloud,
  title = {From Edge to Cloud: Securing Distributed Containerized Applications},
  author = {Verderame, Luca and Bolognesi, Giorgia and Pezzano, Enrico and Rak, Massimiliano and Falcone, Alberto and Benedetti, Giacomo and Guarascio, Massimo and Caviglione, Luca and Carbone, Roberto and Doriguzzi-Corin, Roberto and Giacobbe, Maurizio and Merlino, Giovanni and Puliafito, Antonio and Baldo, Massimiliano and Miculan, Marino and Riccio, Vincenzo and Ficco, Massimo},
  booktitle = {IEEE European Symposium on Security and Privacy Workshops},
  year = {2025}
}`,
  },
  {
    id: 'iccsa-2025-ddos',
    category: 'workshops',
    topic: 'ai-security-analysis',
    authors: 'Giacomo Benedetti, Luca Caviglione, Alberto Falcone, Massimo Ficco, Massimo Guarascio, Antonio Guerriero',
    title: 'Detecting DDoS Attacks in Microservice Architectures via AI-Based Agents',
    venue: 'International Conference on Computational Science and Its Applications Workshops',
    year: 2025,
    pdf: 'https://doi.org/10.1007/978-3-031-97603-2_1',
    bibtex: `@inproceedings{benedetti2025ddos,
  title = {Detecting DDoS Attacks in Microservice Architectures via AI-Based Agents},
  author = {Benedetti, Giacomo and Caviglione, Luca and Falcone, Alberto and Ficco, Massimo and Guarascio, Massimo and Guerriero, Antonio},
  booktitle = {International Conference on Computational Science and Its Applications Workshops},
  year = {2025}
}`,
  },
  {
    id: 'ihmmsec-2025-stegomalware',
    category: 'workshops',
    topic: 'systems-security',
    authors: 'Diego Soi, Silvia Lucia Sanna, Giacomo Benedetti, Angelica Liguori, Leonardo Regano, Luca Caviglione, Giorgio Giacinto',
    title: 'Analysis and Detection of Android Stegomalware: The Impact of the Loading Stage',
    venue: 'ACM Workshop on Information Hiding and Multimedia Security',
    year: 2025,
    pdf: 'https://doi.org/10.1145/3733102.3733122',
    bibtex: `@inproceedings{soi2025stegomalware,
  title = {Analysis and Detection of Android Stegomalware: The Impact of the Loading Stage},
  author = {Soi, Diego and Sanna, Silvia Lucia and Benedetti, Giacomo and Liguori, Angelica and Regano, Leonardo and Caviglione, Luca and Giacinto, Giorgio},
  booktitle = {ACM Workshop on Information Hiding and Multimedia Security},
  year = {2025}
}`,
  },
  {
    id: 'icse-2025-reproducible-packaging',
    category: 'conferences',
    topic: 'reproducible-builds',
    authors:
      'Giacomo Benedetti, Oreofe Solarin, Courtney Miller, Greg Tystahl, William Enck, Christian Kästner, Alexandros Kapravelos, Alessio Merlo, Luca Verderame',
    title: 'An Empirical Study on Reproducible Packaging in Open-Source Ecosystems',
    venue: 'IEEE/ACM International Conference on Software Engineering',
    year: 2025,
    pdf: '/files/icse25.pdf',
    bibtex: `@inproceedings{benedetti2025reproducible,
  title = {An Empirical Study on Reproducible Packaging in Open-Source Ecosystems},
  author = {Benedetti, Giacomo and Solarin, Oreofe and Miller, Courtney and Tystahl, Greg and Enck, William and Kästner, Christian and Kapravelos, Alexandros and Merlo, Alessio and Verderame, Luca},
  booktitle = {IEEE/ACM International Conference on Software Engineering},
  year = {2025}
}`,
  },
  {
    id: 'acns-2025-sbom-python',
    category: 'conferences',
    topic: 'dependency-debloating',
    authors: 'Giacomo Benedetti, Serena Cofano, Alessandro Brighente, Mauro Conti',
    title: 'The Impact of SBOM Generators on Vulnerability Assessment in Python: A Comparison and a Novel Approach',
    venue: 'International Conference on Applied Cryptography and Network Security',
    year: 2025,
    pdf: '/files/acns25.pdf',
    bibtex: `@inproceedings{benedetti2025sbompython,
  title = {The Impact of SBOM Generators on Vulnerability Assessment in Python: A Comparison and a Novel Approach},
  author = {Benedetti, Giacomo and Cofano, Serena and Brighente, Alessandro and Conti, Mauro},
  booktitle = {International Conference on Applied Cryptography and Network Security},
  year = {2025}
}`,
  },
  {
    id: 'trustcom-2024-sbom-tools',
    category: 'conferences',
    topic: 'dependency-debloating',
    authors: "Serena Cofano, Giacomo Benedetti, Matteo Dell'Amico",
    title: 'SBOM Generation Tools in the Python Ecosystem: An In-Detail Analysis',
    venue: 'IEEE International Conference on Trust, Security and Privacy in Computing and Communications',
    year: 2024,
    pdf: '/files/trustcom24.pdf',
    bibtex: `@inproceedings{cofano2024sbom,
  title = {SBOM Generation Tools in the Python Ecosystem: An In-Detail Analysis},
  author = {Cofano, Serena and Benedetti, Giacomo and Dell'Amico, Matteo},
  booktitle = {IEEE International Conference on Trust, Security and Privacy in Computing and Communications},
  year = {2024}
}`,
  },
  {
    id: 'eurospw-2023-privilege',
    category: 'workshops',
    topic: 'supply-chain-security',
    authors: 'Giacomo Benedetti, Luca Verderame, Alessio Merlo',
    title: 'A Preliminary Study of Privilege Life Cycle in Software Management Platform Automation Workflows',
    venue: 'IEEE European Symposium on Security and Privacy Workshops',
    year: 2023,
    pdf: '/files/eurospw23.pdf',
    bibtex: `@inproceedings{benedetti2023privilege,
  title = {A Preliminary Study of Privilege Life Cycle in Software Management Platform Automation Workflows},
  author = {Benedetti, Giacomo and Verderame, Luca and Merlo, Alessio},
  booktitle = {IEEE European Symposium on Security and Privacy Workshops},
  year = {2023}
}`,
  },
  {
    id: 'score-2022-actions',
    category: 'workshops',
    topic: 'supply-chain-security',
    authors: 'Giacomo Benedetti, Luca Verderame, Alessio Merlo',
    title: 'Automatic Security Assessment of GitHub Actions Workflows',
    venue: 'ACM Workshop on Software Supply Chain Offensive Research and Ecosystem Defenses',
    year: 2022,
    pdf: '/files/scored22.pdf',
    bibtex: `@inproceedings{benedetti2022actions,
  title = {Automatic Security Assessment of GitHub Actions Workflows},
  author = {Benedetti, Giacomo and Verderame, Luca and Merlo, Alessio},
  booktitle = {ACM Workshop on Software Supply Chain Offensive Research and Ecosystem Defenses},
  year = {2022}
}`,
  },
  {
    id: 'quatic-2022-risk',
    category: 'conferences',
    topic: 'supply-chain-security',
    authors: 'Giacomo Benedetti, Luca Verderame, Alessio Merlo',
    title: 'Alice in (Software Supply) Chains: Risk Identification and Evaluation',
    venue: 'Quality of Information and Communications Technology',
    year: 2022,
    pdf: '/files/quatic22.pdf',
    bibtex: `@inproceedings{benedetti2022alice,
  title = {Alice in (Software Supply) Chains: Risk Identification and Evaluation},
  author = {Benedetti, Giacomo and Verderame, Luca and Merlo, Alessio},
  booktitle = {Quality of Information and Communications Technology},
  year = {2022}
}`,
  },
];
