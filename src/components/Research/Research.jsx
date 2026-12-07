import React from "react";
import PublicationCard from "./PublicationCard";
import useTimelineReveal from "../Experience/useTimelineReveal";
import "../Experience/Experience.css";
import "./Research.css";

// Dates are the issue (version of record) dates from each DOI's Crossref record.
// `online` is shown under the date when a paper appeared online well before print.
const publications = [
  {
    date: "Dec 2023",
    authors: "M. Alshammari, J. Stavrakakis, A. F. Ahmed and M. Takatsuka",
    title: "Random Projection Forest Initialization for Graph Convolutional Networks",
    venue: "MethodsX",
    details: "Volume 11, 102315",
    links: [
      { label: "Article", href: "https://www.sciencedirect.com/science/article/pii/S2215016123003126" },
      { label: "GitHub", href: "https://github.com/mashaan14/RPTree-GCN" },
    ],
  },
  {
    date: "Mar 2023",
    authors: "M. Alshammari, J. Stavrakakis, A. F. Ahmed and M. Takatsuka",
    title: "Random Projection Tree Similarity Metric for SpectralNet",
    venue: "Array",
    details: "Volume 17, 100274",
    links: [
      { label: "Article", href: "https://doi.org/10.1016/j.array.2022.100274" },
      { label: "GitHub", href: "https://github.com/mashaan14/RPTree-SpectralNet" },
    ],
  },
  {
    date: "Sep 2022",
    authors: "M. Alshammari, J. Stavrakakis and M. Takatsuka",
    title: "A Parameter-Free Graph Reduction for Spectral Clustering and SpectralNet",
    venue: "Array",
    details: "Volume 15, 100192",
    links: [
      { label: "Article", href: "https://doi.org/10.1016/j.array.2022.100192" },
      { label: "GitHub", href: "https://github.com/mashaan14/SC-parameter-free" },
    ],
  },
  {
    // Crossref gives the year only; the month is the DOI's registration date.
    date: "Aug 2022",
    authors: "M. Alshammari, J. Stavrakakis, A. F. Ahmed and M. Takatsuka",
    title: "The Effect of Points Dispersion on the k-nn Search in Random Projection Forests",
    venue: "IEEE Access",
    details: "Volume 10, pp. 80858–80868",
    links: [
      { label: "Article", href: "https://doi.org/10.1109/ACCESS.2022.3195488" },
      { label: "GitHub", href: "https://github.com/mashaan14/RPTree" },
    ],
  },
  {
    date: "Oct 2021",
    authors: "M. Alshammari and M. Alshayeb",
    title: "The Effect of the Dataset Size on the Accuracy of Software Defect Prediction Models: An Empirical Study",
    venue: "Inteligencia Artificial",
    details: "Volume 24, Issue 68, pp. 72–88",
    links: [
      { label: "Article", href: "http://www.journal.iberamia.org/index.php/intartif/article/view/638" },
    ],
  },
  {
    date: "Jun 2021",
    authors: "M. Alshammari, J. Stavrakakis and M. Takatsuka",
    title: "Refining a k-nearest neighbor graph for a computationally efficient spectral clustering",
    venue: "Pattern Recognition",
    details: "Volume 114, 107869",
    links: [
      { label: "Article", href: "https://doi.org/10.1016/j.patcog.2021.107869" },
      { label: "arXiv", href: "https://doi.org/10.48550/arXiv.2302.11296" },
      { label: "GitHub", href: "https://github.com/mashaan14/Spectral-Clustering" },
    ],
  },
  {
    date: "Dec 2019",
    authors: "M. Alshammari and M. Takatsuka",
    title: "Approximate spectral clustering density-based similarity for noisy datasets",
    venue: "Pattern Recognition Letters",
    details: "Volume 128, pp. 155–161",
    links: [
      { label: "Article", href: "https://doi.org/10.1016/j.patrec.2019.08.020" },
      { label: "arXiv", href: "https://doi.org/10.48550/arXiv.2302.11298" },
      { label: "GitHub", href: "https://github.com/mashaan14/ASC-noisy" },
    ],
  },
  {
    date: "May 2019",
    authors: "M. Alshammari and M. Takatsuka",
    title: "Approximate spectral clustering with eigenvector selection and self-tuned k",
    venue: "Pattern Recognition Letters",
    details: "Volume 122, pp. 31–37",
    links: [
      { label: "Article", href: "https://doi.org/10.1016/j.patrec.2019.02.006" },
      { label: "arXiv", href: "https://doi.org/10.48550/arXiv.2302.11297" },
      { label: "GitHub", href: "https://github.com/mashaan14/ASC-self-tuned-k" },
    ],
  },
  {
    date: "Apr 2019",
    online: "Jun 2018",
    authors: "U. Baroudi, M. Bin-Yahya, M. Alshammari and U. Yaqoub",
    title: "Ticket-Based QoS Routing Optimization using Genetic Algorithm for WSN Applications in Smart Grid",
    venue: "Journal of Ambient Intelligence and Humanized Computing",
    details: "Volume 10, pp. 1325–1338",
    links: [
      { label: "Article", href: "https://link.springer.com/article/10.1007%2Fs12652-018-0906-0" },
      { label: "GitHub", href: "https://github.com/mashaan14/GA-WSN-SmartGrid" },
    ],
  },
  {
    date: "Nov 2018",
    authors: "M. Alshammari and M. Takatsuka",
    title: "Approximate Spectral Clustering using Topology Preserving Methods and Local Scaling",
    venue: "ICONIP 2018, 25th International Conference on Neural Information Processing",
    details: "pp. 109–121",
    links: [
      { label: "Article", href: "https://link.springer.com/chapter/10.1007%2F978-3-030-04212-7_10" },
    ],
  },
  {
    date: "May 2016",
    authors: "E. S. M. El-Alfy and M. Alshammari",
    title: "Towards scalable rough set based attribute subset selection for intrusion detection using parallel genetic algorithm in MapReduce",
    venue: "Simulation Modelling Practice and Theory",
    details: "Volume 64, pp. 18–29",
    links: [
      { label: "Article", href: "https://doi.org/10.1016/j.simpat.2016.01.010" },
    ],
  },
  {
    date: "Apr 2015",
    authors: "M. Alshammari and E. S. M. El-Alfy",
    title: "MapReduce implementation for minimum reduct using parallel genetic algorithm",
    venue: "ICICS 2015, 6th International Conference on Information and Communication Systems",
    details: "pp. 13–18",
    links: [
      { label: "Article", href: "https://doi.org/10.1109/IACS.2015.7103194" },
    ],
  },
];

export default function Research() {
  const timelineRef = useTimelineReveal();

  return (
    <div className="experience-section">
      <h1 className="page-title">Research and Publications</h1>
      <div className="research-links-top">
        <a href="https://orcid.org/0000-0002-7864-0011" target="_blank" rel="noopener noreferrer">ORCID<span aria-hidden="true"> ↗</span></a>
        <a href="https://scholar.google.com/citations?user=V3YkUVgAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">Scholar<span aria-hidden="true"> ↗</span></a>
      </div>
      <ol className="experience-timeline research-timeline" aria-label="Publications, newest first" ref={timelineRef}>
        {publications.map((publication) => (
          <PublicationCard key={publication.title} {...publication} />
        ))}
      </ol>
    </div>
  );
}
