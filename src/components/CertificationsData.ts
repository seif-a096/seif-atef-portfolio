import certReactUltimate from "../assets/certs/cert_react_ultimate.png";
import certJsComplete from "../assets/certs/cert_js_complete.png";
import certNodejsBootcamp from "../assets/certs/cert_nodejs_bootcamp.png";
import certHtmlCss from "../assets/certs/cert_html_css.png";
import certMlStanford from "../assets/certs/cert_ml_stanford.png";
import certIbmDataScience from "../assets/certs/cert_ibm_datascience.png";
import certGciUtokyo from "../assets/certs/cert_gci_utokyo.png";

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  color: string;
  track: "ai" | "web";
  image: string;
  credentialUrl?: string;
}

export const certificationsData: Certification[] = [
  {
    id: "gci-utokyo",
    name: "GCI World April 2026 — Data Science",
    issuer: "Matsuo-Iwasawa Lab, University of Tokyo",
    date: "Aug 2026",
    color: "#d2ff00",
    track: "ai",
    image: certGciUtokyo,
  },
  {
    id: "ibm-data-science",
    name: "IBM Data Science Professional Certificate",
    issuer: "IBM / Coursera",
    date: "Aug 2026",
    color: "#00d4ff",
    track: "ai",
    image: certIbmDataScience,
    credentialUrl:
      "https://coursera.org/verify/professional-cert/NRCBRJZ2T35M",
  },
  {
    id: "ml-specialization",
    name: "Machine Learning Specialization",
    issuer: "DeepLearning.AI & Stanford",
    date: "Jul 2026",
    color: "#ff5a5f",
    track: "ai",
    image: certMlStanford,
    credentialUrl:
      "https://coursera.org/verify/specialization/E3G7M5K5H97T",
  },
  {
    id: "nodejs-bootcamp",
    name: "Node.js, Express & MongoDB: The Complete Bootcamp",
    issuer: "Udemy",
    date: "Mar 2026",
    color: "#68a063",
    track: "web",
    image: certNodejsBootcamp,
    credentialUrl:
      "https://www.udemy.com/certificate/UC-60dbfe21-d45e-4344-ad4a-53b216b951f7/",
  },
  {
    id: "react-ultimate",
    name: "The Ultimate React Course 2025: React, Next.js, Redux & More",
    issuer: "Udemy",
    date: "Jan 2026",
    color: "#61DAFB",
    track: "web",
    image: certReactUltimate,
    credentialUrl:
      "https://www.udemy.com/certificate/UC-ca0e8b11-641a-4f43-96e8-b83d9668e9eb/",
  },
  {
    id: "js-complete",
    name: "The Complete JavaScript Course 2025: From Zero to Expert!",
    issuer: "Udemy",
    date: "Aug 2025",
    color: "#f7df1e",
    track: "web",
    image: certJsComplete,
    credentialUrl:
      "https://www.udemy.com/certificate/UC-19b521d2-eb35-4b3c-a016-90befaf3aaca/",
  },
  {
    id: "html-css-responsive",
    name: "Build Responsive Websites — HTML & CSS",
    issuer: "Udemy",
    date: "Jul 2025",
    color: "#e44d26",
    track: "web",
    image: certHtmlCss,
    credentialUrl:
      "https://www.udemy.com/certificate/UC-facc9117-be96-4481-8087-ac1ed9b0b620/",
  },
];
