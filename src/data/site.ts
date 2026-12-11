// All the content of the site. Edit this file to add a project, a
// publication or a job; the page is built from it.

import slicerAstro from "../assets/portfolio/work1.png";
import slicer from "../assets/portfolio/work2.png";
import hive from "../assets/portfolio/hive_logo.png";
import slim from "../assets/portfolio/work6.png";
import ohif from "../assets/portfolio/work7.png";
import amuse from "../assets/portfolio/work3.png";

import groningen from "../assets/logos/groningen.png";
import kitware from "../assets/logos/kitware.png";
import leiden from "../assets/logos/leiden.png";
import sapienza from "../assets/logos/sapienza.png";
import dp from "../assets/dp-logo.svg";

import thijs from "../assets/people/client_0.jpg";
import john from "../assets/people/client_1.jpg";
import paolo from "../assets/people/client_2.jpg";

export const person = {
  name: "Davide Punzo",
  role: "Scientific Software and Visualization Developer",
  email: "punzodavide@hotmail.it",
  github: "https://github.com/Punzo",
  linkedin: "https://www.linkedin.com/in/davide-punzo-43a40b75/",
  description:
    "Freelance scientific software developer: scientific visualization, high-performance computing and GPU-accelerated 3D graphics, for astronomy, medical imaging, physics and microscopy.",
};

// the words typed in the hero, one after the other
export const typed = [
  "Astronomer",
  "Scientific Visualization",
  "Medical Imaging",
  "3D Slicer",
  "High Performance Computing",
  "GPU-accelerated 3D graphics",
  "Desktop and web applications",
];

export const about = [
  "Trained as an astronomer, I'm a freelance software developer specialized in scientific visualization, high-performance computing (HPC), and GPU-accelerated 3D graphics. I help researchers, labs, and companies transform complex scientific data into fast, interactive visual tools.",
  "My core expertise includes C++, Python, JavaScript, TypeScript, OpenGL/WebGL/WebGPU, OpenCL/CUDA, multi-threaded rendering pipelines, and GPGPU-based simulation. I also design and develop intuitive graphical user interfaces (e.g. Qt, VTK and 3D Slicer) and modern web front-ends (e.g. React, OHIF and SLIM).",
  "I've contributed to multiple research projects and peer-reviewed publications across astronomy, medical imaging, physics, and microscopy. My work bridges performance, usability, and clarity—enabling users to explore and analyze data with speed and confidence.",
];

export const skills = [
  {
    group: "Visualization & graphics",
    items: ["Scientific Visualization", "3D Interaction", "Image Processing", "OpenGL / WebGL / WebGPU", "3D Slicer / VTK"],
  },
  {
    group: "HPC & GPU",
    items: ["High Performance Computing", "OpenCL / CUDA", "OpenMP / OpenMPI / TBB"],
  },
  {
    group: "Languages",
    items: ["C++", "Python", "JavaScript", "TypeScript"],
  },
  {
    group: "Applications",
    items: ["Desktop Applications", "Qt", "Front-End Web Dev", "React"],
  },
  {
    group: "Engineering",
    items: ["CI/CD / DevOps", "Agile Development"],
  },
];

export const spoken = [
  { name: "Italian", level: "Native proficiency" },
  { name: "English", level: "Professional working proficiency" },
];

export type Field = "Astronomy" | "Medical imaging";

export const projects: {
  name: string;
  url: string;
  text: string;
  role?: string;
  field: Field;
  image: ImageMetadata;
  look?: "photo" | "dark";
}[] = [
  {
    name: "SlicerAstro",
    url: "https://www.davidepunzo.com/SlicerAstroApp/",
    text: "Interactive 3D visualisation and analysis of HI and spectral-line data cubes: a standalone application and a 3D Slicer extension.",
    role: "Creator and maintainer",
    field: "Astronomy",
    image: slicerAstro,
  },
  {
    name: "3D Slicer",
    url: "https://slicer.readthedocs.io/en/latest/user_guide/about.html#groups-contributing-to-the-core-engineering-of-slicer-in-a-major-way",
    text: "Open-source platform for medical image computing and 3D visualisation.",
    role: "Core contributor",
    field: "Medical imaging",
    image: slicer,
  },
  {
    name: "ImagineHive",
    url: "https://www.dnahive.com/imaging3d.html",
    text: "3D medical imaging at DNA-HIVE, in collaboration with Weill Cornell Medical Center (New York).",
    field: "Medical imaging",
    image: hive,
  },
  {
    name: "SLIM",
    url: "https://github.com/MGHComputationalPathology/slim",
    text: "Slide microscopy viewer of the Imaging Data Commons (Massachusetts General Hospital), with RadicalImaging.",
    field: "Medical imaging",
    image: slim,
    look: "photo",
  },
  {
    name: "OHIF",
    url: "https://github.com/OHIF/Viewers",
    text: "Open-source web viewer for medical images, for the Imaging Data Commons (Harvard Medical School), with RadicalImaging.",
    field: "Medical imaging",
    image: ohif,
    look: "dark",
  },
  {
    name: "HiGPUs / AMUSE",
    url: "https://amuse.readthedocs.io/en/latest/reference/available-codes.html#higpus",
    text: "HiGPUs, an N-body code for clusters of GPUs, in AMUSE, the Astrophysical Multipurpose Software Environment.",
    field: "Astronomy",
    image: amuse,
  },
];

export const services = [
  {
    icon: "chart",
    title: "Scientific visualization tools",
    text: "Interactive 2D/3D viewers and visual analytics for your data: volume rendering, slices, linked views, annotations and measurements, on the desktop (Qt, VTK) or in the browser (WebGL/WebGPU, React).",
  },
  {
    icon: "cube",
    title: "3D Slicer extensions and applications",
    text: "Custom modules, extensions and complete applications built on 3D Slicer, packaged for Linux, Windows and macOS, like SlicerAstro.",
  },
  {
    icon: "chip",
    title: "GPU and HPC acceleration",
    text: "Faster simulations and processing pipelines with CUDA, OpenCL and multi-threading (OpenMP, MPI, TBB), from a research prototype to production code, for example particle simulations (e.g. N-body) on clusters of GPUs.",
  },
  {
    icon: "layout",
    title: "Web viewers for medical and microscopy images",
    text: "Image viewers in the browser, built on OHIF and SLIM, for radiology and slide microscopy, with the Imaging Data Commons experience.",
  },
  {
    icon: "compass",
    title: "Architecture and consulting",
    text: "Requirements, architecture and a roadmap for new scientific software; review and modernisation of existing code.",
  },
  {
    icon: "package",
    title: "Packaging, CI and documentation",
    text: "Cross-platform builds, installers, continuous integration and documentation, so that your users can install and use the software.",
  },
];

type Link = { text: string; url: string };

export const experience: {
  when: string;
  title: string;
  where: string;
  logo: ImageMetadata;
  summary?: string;
  points?: string[];
  links?: { label: string; items: (Link | string)[][] };
  note?: string;
}[] = [
  {
    when: "Sep 2018 – Present",
    title: "Professional Freelancer",
    where: "Scientific Software Developer",
    logo: dp,
    summary:
      "Providing advanced freelance development services in scientific and computational domains, with clients across astronomy, medical imaging, and physics. Key areas of expertise include:",
    points: [
      "Scientific software development for data analysis and interactive exploration",
      "HPC and GPU computing (CUDA, OpenCL, GPGPU techniques)",
      "3D and volume visualization using OpenGL/WebGL/WebGPU",
      "Image processing and high-throughput data pipelines",
      "UI/UX design for both desktop (Qt, C++, Python) and web (React, JavaScript, TypeScript) applications",
    ],
    links: {
      label: "Major open source contributions and collaborations:",
      items: [
        [
          { text: "DNA-HIVE", url: "https://www.dnahive.com" },
          " / ",
          { text: "Weill Cornell Medical Center", url: "https://weillcornell.org/" },
          " collaboration (Presbyterian hospital/Cornell University, New York, USA)",
        ],
        [
          { text: "OHIF viewer", url: "https://github.com/OHIF/Viewers" },
          ", ",
          { text: "RadicalImaging", url: "https://radicalimaging.com/" },
          " / ",
          { text: "IDC", url: "https://imaging.datacommons.cancer.gov/" },
          " collaboration (Harvard Medical School, Boston, USA)",
        ],
        [
          { text: "SLIM microscopy viewer", url: "https://github.com/MGHComputationalPathology/slim" },
          ", ",
          { text: "RadicalImaging", url: "https://radicalimaging.com/" },
          " / ",
          { text: "IDC", url: "https://imaging.datacommons.cancer.gov/" },
          " collaboration (Massachusetts General Hospital, Boston, USA)",
        ],
        [
          "Major contributions to ",
          { text: "3D Slicer", url: "https://www.slicer.org/" },
          ", a C++/Python image computing platform optimized for 2D/3D visualization",
        ],
        [
          { text: "SlicerAstro", url: "https://github.com/Punzo/SlicerAstro" },
          " maintenance (Kapteyn Astronomical Institute, Groningen, Netherlands)",
        ],
      ],
    },
  },
  {
    when: "May 2017 – Aug 2018",
    title: "Scientific Software Developer",
    where: "Kapteyn Astronomical Institute, University of Groningen",
    logo: groningen,
    summary:
      "Development of SlicerAstro, an extension to 3D Slicer for the 3D visualization and analysis of neutral hydrogen (HI) astronomical data:",
    points: [
      "Designed and implemented advanced modules in C++ and Python to support quantitative 3D visualization workflows, using VTK for rendering and Qt for interactive GUI components",
      "Contributed upstream to the 3D Slicer core, including the development of a new interactive plotting infrastructure and enhancements to synchronized multi-view 3D navigation",
      "Integrated domain-specific visual analytics techniques—merging custom algorithms with responsive user interface elements—to streamline the interpretation of complex volumetric datasets",
      "Focused on improving performance, usability, and scientific insight for astronomers working with large-scale HI survey data",
    ],
  },
  {
    when: "Apr 2016 – May 2016",
    title: "Visiting Scholar",
    where: "Kitware Inc.",
    logo: kitware,
    summary:
      "Conducted a focused research visit at Kitware’s Carrboro office to develop and integrate custom features for 3D Slicer, supporting SlicerAstro and related extensions. Key contributions included:",
    points: [
      "Implementing support for managing custom orientation presets within 3D Slicer to enhance user workflow flexibility",
      "Developing GPU-accelerated volumetric filters to improve performance and processing speed for large scientific datasets",
    ],
    note: "Collaborated closely with Kitware’s expert developers, under the mentorship of J.C. Fillion Robin, to deliver robust and optimized solutions aligned with the 3D Slicer ecosystem.",
  },
  {
    when: "Apr 2013 – Apr 2017",
    title: "PhD Astronomy",
    where: "Kapteyn Astronomical Institute, University of Groningen",
    logo: groningen,
    summary:
      "3D Visualization and Analysis of HI in and around galaxies. Developed SlicerAstro, an extension for 3D Slicer tailored to radio-astronomical data (HI), enabling advanced 3D visual analytics for large-scale galactic datasets. Led the project from concept through design, development, and publication:",
    points: [
      "Initiated and led the full development cycle of SlicerAstro to visualize and analyze 3D HI data from upcoming blind surveys",
      "Conducted deep analysis of astronomical data structures and image processing needs to define interactive visualization workflows",
      "Designed software architecture and roadmap using Agile principles to ensure iterative development and reproducibility",
      "Focused on innovation in volume rendering, 3D modeling of galaxies, and human–data interaction",
    ],
    links: {
      label: "",
      items: [
        [
          "Thesis: ",
          { text: "3D Visualization and Analysis of HI in and around galaxies", url: "http://hdl.handle.net/11370/9a8a0ee9-5c0d-4554-ad56-98f371bf6ced" },
          ". Supervisor: prof. dr. J.M. (Thijs) van der Hulst.",
        ],
      ],
    },
  },
  {
    when: "Mar 2012 – May 2012",
    title: "Visiting Scholar",
    where: "Leiden Observatory",
    logo: leiden,
    summary: "A scholar visit at the Leiden Observatory (Netherlands) for:",
    links: {
      label: "",
      items: [
        [
          "including ",
          { text: "HiGPUs", url: "https://www.ascl.net/1207.002" },
          " (an N-body code running on clusters equipped with GPUs) in the framework of ",
          { text: "AMUSE", url: "https://amusecode.github.io/" },
          " (Astrophysical Multipurpose Software Environment)",
        ],
        ["investigating solar system dynamics exploiting several Dutch cluster infrastructures such as SARA"],
      ],
    },
    note: "The visit was hosted by prof. dr. S. Portegies Zwart and funded also by the HPC-Europa2 grant I won (number: 1249).",
  },
  {
    when: "Oct 2011 – Feb 2013",
    title: "PhD Astronomy",
    where: "Department of Physics, University of Rome",
    logo: sapienza,
    summary:
      "Hybrid CPU-GPU cluster N-body simulations and solar system dynamics. I specialized in scientific computing focusing on the exploitation of GPUs in HPC. I contributed in a major way to HiGPUs (an N-body code running on clusters equipped with GPUs) and I studied solar system dynamics through N-body simulations. The PhD ended prematurely because of absence of funds. Supervisor: prof. dr. R. Capuzzo Dolcetta.",
  },
];

export const education = [
  {
    when: "Sep 2009 – Jul 2011",
    title: "Master Degree: Astronomy and Astrophysics",
    where: "Department of Physics, University of Rome",
    logo: sapienza,
    text: "Thesis: “Optimizations of N-body codes on hybrid CPU-GPU cluster architectures.”",
  },
  {
    when: "Sep 2006 – Jul 2009",
    title: "Bachelor Degree: Physics and Astrophysics",
    where: "Department of Physics, University of Rome",
    logo: sapienza,
    text: "Dissertation: “The classical gravitational N-body problem.”",
  },
];

export const publications: {
  year: number;
  title: string;
  authors: string;
  venue: string;
  url: string;
  field: Field | "HPC";
}[] = [
  {
    year: 2025,
    title: "Use of augmented reality with image fusion to facilitate surgical stoma creation: an IDEAL stage 2A case series",
    authors: "Pua et al.",
    venue: "Frontiers in Virtual Reality",
    url: "https://www.frontiersin.org/journals/virtual-reality/articles/10.3389/frvir.2025.1709269/full",
    field: "Medical imaging",
  },
  {
    year: 2024,
    title: "Enrichment of lung cancer computed tomography collections with AI-derived annotations",
    authors: "Krishnaswamy et al.",
    venue: "Scientific Data",
    url: "https://www.nature.com/articles/s41597-023-02864-y",
    field: "Medical imaging",
  },
  {
    year: 2023,
    title: "Interoperable slide microscopy viewer and annotation tool for imaging data science and computational pathology",
    authors: "Gorman et al.",
    venue: "Nature Communications",
    url: "https://www.nature.com/articles/s41467-023-37224-2",
    field: "Medical imaging",
  },
  {
    year: 2021,
    title: "NCI Imaging Data Commons",
    authors: "Fedorov et al.",
    venue: "Cancer Research",
    url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8373794/",
    field: "Medical imaging",
  },
  {
    year: 2018,
    title: "AMUSE: The Astrophysical Multipurpose Software Environment",
    authors: "Portegies Zwart et al.",
    venue: "Zenodo",
    url: "https://ui.adsabs.harvard.edu/abs/2018zndo...1443252P/abstract",
    field: "Astronomy",
  },
  {
    year: 2017,
    title: "SlicerAstro: A 3-D interactive visual analytics tool for HI data",
    authors: "Punzo et al.",
    venue: "Astronomy and Computing",
    url: "https://ui.adsabs.harvard.edu/abs/2017A%26C....19...45P/abstract",
    field: "Astronomy",
  },
  {
    year: 2016,
    title: "SlicerAstro: Astronomy (HI) extension for 3D Slicer",
    authors: "Punzo et al.",
    venue: "Astrophysics Source Code Library",
    url: "https://ui.adsabs.harvard.edu/abs/2016ascl.soft11021P/abstract",
    field: "Astronomy",
  },
  {
    year: 2016,
    title: "Finding faint H I structure in and around galaxies: Scraping the barrel",
    authors: "Punzo et al.",
    venue: "Astronomy and Computing",
    url: "https://ui.adsabs.harvard.edu/abs/2016A%26C....17..163P/abstract",
    field: "Astronomy",
  },
  {
    year: 2016,
    title: "Introducing SlicerAstro: A Visualization Tool for Hydrogen in Galaxies",
    authors: "Punzo et al.",
    venue: "Kitware Blog",
    url: "https://blog.kitware.com/introducing-slicerastro-a-visualization-tool-for-hydrogen-in-galaxies/",
    field: "Astronomy",
  },
  {
    year: 2015,
    title: "The role of 3-D interactive visualization in blind surveys of HI in galaxies",
    authors: "Punzo et al.",
    venue: "Astronomy and Computing",
    url: "https://ui.adsabs.harvard.edu/abs/2015A%26C....12...86P/abstract",
    field: "Astronomy",
  },
  {
    year: 2014,
    title: "The secular evolution of the Kuiper belt after a close stellar encounter",
    authors: "Punzo et al.",
    venue: "Monthly Notices of the Royal Astronomical Society",
    url: "https://ui.adsabs.harvard.edu/abs/2014MNRAS.444.2808P/abstract",
    field: "Astronomy",
  },
  {
    year: 2013,
    title: "A fully parallel, high precision, N-body code running on hybrid computing platforms",
    authors: "Capuzzo-Dolcetta et al.",
    venue: "Journal of Computational Physics",
    url: "https://ui.adsabs.harvard.edu/abs/2013JCoPh.236..580C/abstract",
    field: "HPC",
  },
];

export const testimonials: {
  quote: string;
  name: string;
  role: string;
  kind: string;
  photo: ImageMetadata;
  featured?: boolean;
}[] = [
  {
    quote:
      "Davide did a PhD project on 3D Visualisation of Radio Astronomical Data with me. I have been very impressed with the results and especially with Davide's capabilities to provide excellent, user friendly and innovative software. The experience he built up during this project is impressive, ranging from coding software at various levels, including the core level of the well developed package 3D Slicer, to being able to translate user input effectively into well developed and efficient software for the user. The package he developed, SlicerAstro, is now being used more and more widely by the radio astronomical community.",
    name: "prof. dr. J.M. (Thijs) van der Hulst",
    role: "Kapteyn Astronomical Institute, University of Groningen",
    kind: "Supervisor",
    photo: thijs,
    featured: true,
  },
  {
    quote:
      "We contacted Davide to make a pure C++ GUI for the CFD tools of our company, which involved using both Qt and VTK. Davide showed both a tremendous, higher than expected, productivity, despite not being familiar with the CFD field, and a large flexibility in meeting all our needs during the process. We hope to have him on board again for all our future needs.",
    name: "Paolo Lampitella",
    role: "CFD Software Developer and Consultant, PMSQUARED ENGINEERING SRLS",
    kind: "Client",
    photo: paolo,
  },
  {
    quote:
      "Davide came highly recommended to us by one of the primary 3D Slicer contributors, and did not disappoint. His expert knowledge of 3D Slicer and VTK was invaluable to our project and both his code and work ethic were of a high standard. It was a pleasure working with him and we hope to again in future.",
    name: "John Dexter",
    role: "Technical lead, ProxSim ltd.",
    kind: "Client",
    photo: john,
  },
];

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About me" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "publications", label: "Publications" },
  { id: "contact", label: "Contact" },
];
