"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Github,
  Linkedin,
  Mail,
  Menu,
  Sparkles,
  Trophy,
  X,
  ExternalLink,
  FileText,
  Cpu,
  Phone,
} from "lucide-react";
import { useState } from "react";


const projects = [
  {
    number: "01",
    name: "FinDoc — Multi-Agent Financial Risk Analysis System",
    type: "GENERATIVE AI · RAG · MULTI-AGENT SYSTEMS",

    description:
      "Built a multi-agent financial document intelligence system that analyzes 300+ page annual reports using a LangGraph pipeline: Decomposer → Retriever → Analyst → Validator → Summarizer. Features hybrid table-aware retrieval, financial ratio verification, and source-grounded answers with page and table citations.",

    impact:
      "Recall@5: 0.28 → 0.80 | Numerical accuracy: 10.5% → 55.3%",

    stack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "ChromaDB",
      "RAG",
      "Gemma",
      "Docker",
      "Streamlit"
    ],

    github:
      "https://github.com/yashmishra1234567890/FinDoc-Risk-Engine",

    demo:
      "https://yashmishra1234567890-findoc-risk-engine-frontendapp-0k0ooh.streamlit.app/",

    featured: true,
  },

  {
    number: "02",
    name: "RT-DETR — TensorRT C++ Inference Pipeline",
    type: "COMPUTER VISION · DEEP LEARNING · MODEL OPTIMIZATION",

    description:
      "Engineered an end-to-end real-time object detection deployment pipeline covering PyTorch model preparation, ONNX export, TensorRT FP16 optimization, and native C++ inference. Implemented image preprocessing, dynamic tensor handling, and end-to-end post-processing without NMS.",

    impact:
      "71.86 ms inference latency on NVIDIA RTX 3050",

    stack: [
      "Python",
      "PyTorch",
      "RT-DETR",
      "ONNX",
      "TensorRT 10",
      "C++",
      "OpenCV",
      "CUDA"
    ],

    github:
      "https://github.com/yashmishra1234567890/rtdetr-tensorrt-cpp-pipeline",

    demo: "",

    featured: false,
  },

  {
    number: "03",
    name: "SAARTHI1-7 — Indian Sign Language Translator",
    type: "COMPUTER VISION · ACCESSIBILITY · SEQUENCE MODELING",

    description:
      "Developed a real-time Indian Sign Language translation system using MediaPipe landmark extraction and LSTM sequence modeling. Built a bidirectional communication pipeline supporting sign-to-text-to-speech and text-to-animated-sign generation, with temporal smoothing for continuous gesture recognition.",

    impact:
      "74% accuracy on continuous gesture streams | Patent published",

    stack: [
      "Python",
      "OpenCV",
      "MediaPipe",
      "LSTM",
      "Deep Learning",
      "Computer Vision"
    ],

    github:
      "https://github.com/yashmishra1234567890/ISL_to_text",

    demo:
      "https://drive.google.com/file/d/1PRIt7V1zoxvZ5WHc2k3M8m6CyQAlh2g6/view",

    featured: false,
  },
];


const achievements = [
  {
    title: "BUILDWITHINDIA 2025",
    place: "1st Place",
    detail: "Final held at Google Office, Gurugram · 15 May 2025",
    image: "/images/buildwithindia.jpg",
    links: [
      {
        label: "LinkedIn announcement",
        url: "https://www.linkedin.com/posts/buildwithindia-hackwithindia-google-ugcPost-7308424256109826048-kNFo/",
      },
      {
        label: "Instagram reel",
        url: "https://www.instagram.com/reel/DHY0U04SkNg/?stkn=MTFtamp5cTg5MTB1bg==",
      },
    ],
  },
  {
    title: "TECH PRAGYAN 2025",
    place: "1st Place",
    detail: "National Level Hackathon · Team Pikachu · 27 March 2025",
    image: "/images/tech-pragyan.jpg",
    links: [
      {
        label: "LinkedIn announcement",
        url: "https://www.linkedin.com/posts/techpragyan2025-hackathonwinners-innovation-share-7312761591848968195-QWvk/",
      },
    ],
  },
  {
    title: "VIRTUAL VISTA 2.0 — IEEE",
    place: "1st Place",
    detail: "Team Pikachu · Acropolis Institute of Technology and Research, Indore",
    image: "",
    links: [
      {
        label: "IEEE Student Branch reference",
        url: "https://www.gniindia.org/ieee-sb.php",
      },
    ],
  },
];

const skills = [
  {
    category: "AI / MACHINE LEARNING",
    items: ["Python", "PyTorch", "TensorFlow", "Scikit-learn", "Computer Vision", "NLP"],
  },
  {
    category: "GENERATIVE AI",
    items: ["LLMs", "RAG", "LangChain", "LangGraph", "Hugging Face", "FAISS", "Qdrant"],
  },
  {
    category: "BACKEND & DEPLOYMENT",
    items: ["FastAPI", "Flask", "Docker", "Streamlit", "REST APIs", "Git"],
  },
  {
    category: "DATA & PROGRAMMING",
    items: ["SQL", "C++", "NumPy", "Pandas", "OpenCV"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a href="#home" className="brand" onClick={closeMenu}>
          YM<span>.</span>
        </a>
        <button
          className="mobile-menu-button"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          {[
            ["About", "#about"],
            ["Projects", "#projects"],
            ["Experience", "#experience"],
            ["Achievements", "#achievements"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <a href={href} key={label} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a
  className="nav-resume"
  href="/resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
>
  Resume <ArrowUpRight size={14} />
</a>
        </nav>
      </header>

      <section className="hero section-wrap" id="home">
        <motion.div
          className="hero-copy"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.7 }}
        >
          <div className="availability">
            <span className="availability-dot" />
            OPEN TO FULL-TIME OPPORTUNITIES
          </div>
          <p className="hero-kicker">HELLO, I&apos;M YASH MISHRA</p>
          <h1>
            I build
            <br />
            <span>AI systems</span>
            <br />
            that solve real problems.
          </h1>
          <p className="hero-description">
            AI Engineer focused on Generative AI, LLM applications, RAG
            pipelines, and practical machine learning systems.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowUpRight size={17} />
            </a>
            <a className="button button-ghost" href="#contact">
              Let&apos;s connect <ArrowDownRight size={17} />
            </a>
          </div>
          <div className="hero-socials">
            <a
              href="https://github.com/yashmishra1234567890"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={19} />
            </a>

            <a
              href="https://www.linkedin.com/in/yash-mishra-482939323/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={19} />
            </a>

            <a
              href="https://leetcode.com/u/yash09012005/"
              target="_blank"
              rel="noreferrer"
              aria-label="LeetCode"
            >
              <Code2 size={19} />
            </a>

            <a
              href="https://www.kaggle.com/yash09011"
              target="_blank"
              rel="noreferrer"
              aria-label="Kaggle"
            >
              <Cpu size={19} />
            </a>

            <span className="social-note">
              INDORE, INDIA · AVAILABLE PAN-INDIA / REMOTE
            </span>
</div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-core">
            <BrainCircuit size={76} strokeWidth={1.15} />
            <span>INTELLIGENCE<br />IN ACTION</span>
          </div>
          <div className="floating-tag tag-top"><Sparkles size={14} /> GENERATIVE AI</div>
          <div className="floating-tag tag-bottom"><Cpu size={14} /> ENGINEERING</div>
          <div className="visual-index">AI / ML<br />ENGINEER</div>
        </motion.div>
        <a href="#about" className="scroll-cue">
          SCROLL TO EXPLORE <span>↓</span>
        </a>
      </section>

      <section className="intro-strip">
        <div className="section-wrap strip-inner">
          <span>BUILDING WITH</span>
          <strong>LLMs</strong>
          <i />
          <strong>RAG</strong>
          <i />
          <strong>AGENTIC AI</strong>
          <i />
          <strong>COMPUTER VISION</strong>
          <i />
          <strong>PYTHON</strong>
        </div>
      </section>

      <section className="section-wrap content-section" id="about">
        <SectionHeading
          eyebrow="01 / ABOUT"
          title="Engineer by mindset. Builder by practice."
          description="I enjoy turning ideas into working AI applications — from model experimentation to backend APIs and deployment."
        />
        <div className="about-grid">
          <div className="about-main">
            <p>
              I&apos;m an AI & Machine Learning engineering graduate from
              Acropolis Institute of Technology and Research, Indore. My work
              spans Generative AI, retrieval-augmented generation, computer
              vision, and backend development.
            </p>
            <p>
              I care about building systems that can be evaluated, improved,
              and used beyond a notebook. I enjoy solving practical problems
              through experimentation, engineering, and iteration.
            </p>
          </div>
          <div className="about-facts">
            <div><span>EDUCATION</span><strong>B.Tech · CSE (AI & ML)</strong><small>Acropolis Institute of Technology and Research</small></div>
            <div><span>FOCUS</span><strong>AI / ML Engineering</strong><small>GenAI · RAG · Computer Vision</small></div>
            <div><span>LOCATION</span><strong>Indore, India</strong><small>Open to on-site, hybrid & remote</small></div>
          </div>
        </div>
      </section>

      <section className="section-wrap content-section" id="projects">
        <SectionHeading
          eyebrow="02 / SELECTED WORK"
          title="Projects with purpose."
          description="A selection of systems I have built, tested, and iterated on."
        />
        <div className="projects-list">
          {projects.map((project) => (
            <motion.article
              className={project.featured ? "project-card project-featured" : "project-card"}
              key={project.number}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
            >
              <div className="project-number">{project.number}</div>
              <div className="project-content">
                <span className="eyebrow">{project.type}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-impact"><Sparkles size={15} /> {project.impact}</div>
                {project.number === "01" && (
                  <a className="findoc-case-link" href="#findoc-case-study">
                    Explore technical case study <ArrowUpRight size={14} />
                  </a>
                )}
                {project.number === "02" && (
                  <a className="findoc-case-link" href="#rtdetr-case-study">
                    Explore technical case study <ArrowUpRight size={14} />
                  </a>
                )}
                {project.number === "03" && (
                  <a className="findoc-case-link" href="#isl-case-study">
                    Explore technical case study <ArrowUpRight size={14} />
                  </a>
                )}
                <div className="tag-list">
                  {project.stack.map((item) => <span key={item}>{item}</span>)}
                </div>
              </div>
              <div className="project-links">
                {project.github ? (
                  <a href={project.github} target="_blank" rel="noreferrer" aria-label={`GitHub for ${project.name}`}>
                    <Github size={19} />
                  </a>
                ) : (
                  <span className="link-pending">LINK TO ADD</span>
                )}
                {project.demo ? (
                  <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`Demo for ${project.name}`}>
                    <ExternalLink size={18} />
                  </a>
                ) : null}
              </div>
            </motion.article>
          ))}
        </div>
      </section>
      
<section className="findoc-section" id="findoc-case-study">
  <div className="section-wrap">

    <div className="findoc-header">
      <span className="eyebrow">FEATURED CASE STUDY / 01</span>
      <div className="findoc-label">
        <span className="availability-dot" />
        BUILT & DEPLOYED
      </div>
      <h2>
        FinDoc<span>.</span>
        <br />
        Financial intelligence, engineered.
      </h2>
      <p>
        A multi-agent financial document analysis system that transforms
        complex annual reports into grounded, verifiable financial insights.
        Built with LangGraph, hybrid RAG retrieval and deterministic
        financial calculations.
      </p>

      <div className="findoc-actions">
        <a
          className="button button-primary"
          href="https://yashmishra1234567890-findoc-risk-engine-frontendapp-0k0ooh.streamlit.app/"
          target="_blank"
          rel="noreferrer"
        >
          Live Demo <ArrowUpRight size={16} />
        </a>
        <a
          className="button button-ghost"
          href="https://github.com/yashmishra1234567890/FinDoc-Risk-Engine"
          target="_blank"
          rel="noreferrer"
        >
          <Github size={17} /> Source Code
        </a>
      </div>
    </div>

    <div className="findoc-metrics">
      <div className="findoc-metric">
        <span>RETRIEVAL RECALL@5</span>
        <strong>0.28 <i>→</i> 0.80</strong>
        <small>88-question evaluation set</small>
      </div>
      <div className="findoc-metric">
        <span>NUMERICAL ACCURACY</span>
        <strong>10.5% <i>→</i> 55.3%</strong>
        <small>With deterministic verification</small>
      </div>
      <div className="findoc-metric">
        <span>DOCUMENT SCALE</span>
        <strong>300+</strong>
        <small>Page annual reports</small>
      </div>
    </div>

    <div className="findoc-block">
      <span className="eyebrow">01 / SYSTEM ARCHITECTURE</span>
      <h3>Five agents. One coordinated workflow.</h3>
      <p className="findoc-muted">
        LangGraph orchestrates specialized agents to decompose questions,
        retrieve evidence, analyze financial information, validate results
        and produce grounded responses.
      </p>

      <div className="agent-flow">
        <div className="agent-node">
          <span>01</span>
          <strong>Decomposer</strong>
          <small>Break down the query</small>
        </div>
        <div className="agent-arrow">→</div>
        <div className="agent-node">
          <span>02</span>
          <strong>Retriever</strong>
          <small>Find relevant evidence</small>
        </div>
        <div className="agent-arrow">→</div>
        <div className="agent-node">
          <span>03</span>
          <strong>Analyst</strong>
          <small>Analyze financial data</small>
        </div>
        <div className="agent-arrow">→</div>
        <div className="agent-node">
          <span>04</span>
          <strong>Validator</strong>
          <small>Verify the answer</small>
        </div>
        <div className="agent-arrow">→</div>
        <div className="agent-node">
          <span>05</span>
          <strong>Summarizer</strong>
          <small>Generate final response</small>
        </div>
      </div>
    </div>

    <div className="findoc-block">
      <span className="eyebrow">02 / RETRIEVAL PIPELINE</span>
      <h3>Evidence before answers.</h3>

      <div className="pipeline-grid">
        <div className="pipeline-card">
          <span>01</span>
          <h4>Document Ingestion</h4>
          <p>Process large financial PDFs and extract document content.</p>
        </div>
        <div className="pipeline-card">
          <span>02</span>
          <h4>Hybrid Retrieval</h4>
          <p>ChromaDB retrieval with table-aware evidence and Reciprocal Rank Fusion.</p>
        </div>
        <div className="pipeline-card">
          <span>03</span>
          <h4>Query Refinement</h4>
          <p>Bounded refinement to improve evidence retrieval.</p>
        </div>
        <div className="pipeline-card">
          <span>04</span>
          <h4>Evidence Grounding</h4>
          <p>Generate answers supported by page and table citations.</p>
        </div>
      </div>
    </div>

    <div className="findoc-block">
      <span className="eyebrow">03 / ENGINEERING & VERIFICATION</span>
      <h3>Reducing unsupported financial answers.</h3>

      <div className="verification-grid">
        <div>
          <div className="verification-icon"><BrainCircuit size={23} /></div>
          <h4>Deterministic Financial Calculations</h4>
          <p>
            A dedicated financial-ratio calculator performs numerical
            calculations instead of relying entirely on LLM-generated values.
          </p>
        </div>
        <div>
          <div className="verification-icon"><FileText size={23} /></div>
          <h4>Answer Validation</h4>
          <p>
            A verification step checks financial outputs and rejects
            unsupported questions rather than guessing.
          </p>
        </div>
      </div>
    </div>

    <div className="findoc-block">
      <span className="eyebrow">04 / DEPLOYMENT</span>
      <h3>From local development to deployed application.</h3>

      <div className="deployment-flow">
        <span>PDF DOCUMENTS</span>
        <b>→</b>
        <span>FASTAPI BACKEND</span>
        <b>→</b>
        <span>LANGGRAPH ENGINE</span>
        <b>→</b>
        <span>STREAMLIT UI</span>
      </div>
      <p className="findoc-muted">
        FastAPI backend with asynchronous background ingestion for large PDFs.
        Docker-based deployment on Render with a Streamlit frontend.
      </p>
    </div>

    <div className="findoc-footer">
      <div>
        <span className="eyebrow">BUILT TO MAKE FINANCIAL ANALYSIS MORE RELIABLE</span>
        <h3>Explore the actual implementation.</h3>
      </div>
      <div className="findoc-actions">
        <a
          className="button button-primary"
          href="https://yashmishra1234567890-findoc-risk-engine-frontendapp-0k0ooh.streamlit.app/"
          target="_blank"
          rel="noreferrer"
        >
          Try FinDoc <ArrowUpRight size={16} />
        </a>
        <a
          className="button button-ghost"
          href="https://github.com/yashmishra1234567890/FinDoc-Risk-Engine"
          target="_blank"
          rel="noreferrer"
        >
          View GitHub <Github size={16} />
        </a>
      </div>
    </div>

  </div>
</section>

<section className="findoc-section" id="rtdetr-case-study">
  <div className="section-wrap">
    <div className="findoc-header">
      <span className="eyebrow">FEATURED CASE STUDY / 02</span>
      <div className="findoc-label"><span className="availability-dot" /> BUILT & OPTIMIZED</div>
      <h2>RT-DETR<span>.</span><br />Real-time vision, optimized.</h2>
      <p>An end-to-end object detection deployment pipeline taking a PyTorch model through ONNX export and TensorRT FP16 optimization to native C++ inference on an NVIDIA RTX 3050.</p>
      <div className="findoc-actions">
        <a className="button button-ghost" href="https://github.com/yashmishra1234567890/rtdetr-tensorrt-cpp-pipeline" target="_blank" rel="noreferrer"><Github size={17} /> Source Code</a>
      </div>
    </div>
    <div className="findoc-metrics">
      <div className="findoc-metric"><span>INFERENCE LATENCY</span><strong>71.86 <i>ms</i></strong><small>Measured on NVIDIA RTX 3050</small></div>
      <div className="findoc-metric"><span>PRECISION MODE</span><strong>FP16</strong><small>TensorRT optimization</small></div>
      <div className="findoc-metric"><span>INFERENCE RUNTIME</span><strong>C++</strong><small>Native TensorRT pipeline</small></div>
    </div>
    <div className="findoc-block">
      <span className="eyebrow">01 / DEPLOYMENT PIPELINE</span>
      <h3>From trained model to optimized inference.</h3>
      <p className="findoc-muted">The pipeline converts the model for deployment, optimizes inference with TensorRT FP16, and runs detection through a native C++ application.</p>
      <div className="deployment-flow"><span>PYTORCH MODEL</span><b>→</b><span>ONNX EXPORT</span><b>→</b><span>TENSORRT FP16</span><b>→</b><span>C++ INFERENCE</span></div>
    </div>
    <div className="findoc-block">
      <span className="eyebrow">02 / INFERENCE ENGINEERING</span>
      <h3>Optimized execution, end-to-end.</h3>
      <div className="pipeline-grid">
        <div className="pipeline-card"><span>01</span><h4>Image Preprocessing</h4><p>Prepare images with color conversion, normalization and tensor layout transformation.</p></div>
        <div className="pipeline-card"><span>02</span><h4>Tensor Handling</h4><p>Handle TensorRT input and output tensors in the C++ inference pipeline.</p></div>
        <div className="pipeline-card"><span>03</span><h4>FP16 Optimization</h4><p>Use TensorRT FP16 execution to optimize model inference.</p></div>
        <div className="pipeline-card"><span>04</span><h4>Post-processing</h4><p>Decode model outputs and produce detections without an NMS stage.</p></div>
      </div>
    </div>
    <div className="findoc-footer">
      <div><span className="eyebrow">COMPUTER VISION · MODEL DEPLOYMENT</span><h3>Explore the implementation.</h3></div>
      <div className="findoc-actions"><a className="button button-primary" href="https://github.com/yashmishra1234567890/rtdetr-tensorrt-cpp-pipeline" target="_blank" rel="noreferrer">View Source Code <ArrowUpRight size={16} /></a></div>
    </div>
  </div>
</section>

<section className="findoc-section" id="isl-case-study">
  <div className="section-wrap">
    <div className="findoc-header">
      <span className="eyebrow">FEATURED CASE STUDY / 03</span>
      <div className="findoc-label"><span className="availability-dot" /> PATENT PROJECT</div>
      <h2>SAARTHI1-7<span>.</span><br />Bridging communication through AI.</h2>
      <p>A real-time Indian Sign Language translation system using MediaPipe landmark extraction and LSTM sequence modeling. It supports sign-to-text-to-speech and text-to-animated-sign communication.</p>
      <div className="findoc-actions">
        <a className="button button-primary" href="https://drive.google.com/file/d/1PRIt7V1zoxvZ5WHc2k3M8m6CyQAlh2g6/view" target="_blank" rel="noreferrer">View Demo <ArrowUpRight size={16} /></a>
        <a className="button button-ghost" href="https://github.com/yashmishra1234567890/ISL_to_text" target="_blank" rel="noreferrer"><Github size={17} /> Source Code</a>
      </div>
    </div>
    <div className="findoc-metrics">
      <div className="findoc-metric"><span>CONTINUOUS GESTURE ACCURACY</span><strong>74%</strong><small>On continuous gesture streams</small></div>
      <div className="findoc-metric"><span>LANDMARK EXTRACTION</span><strong>322</strong><small>MediaPipe landmarks per frame</small></div>
      <div className="findoc-metric"><span>COMMUNICATION</span><strong>2-WAY</strong><small>Sign-to-text and text-to-sign</small></div>
    </div>
    <div className="findoc-block">
      <span className="eyebrow">01 / SYSTEM WORKFLOW</span>
      <h3>Two directions. One communication bridge.</h3>
      <div className="pipeline-grid">
        <div className="pipeline-card"><span>01</span><h4>Sign Capture</h4><p>Capture live sign gestures through a camera feed.</p></div>
        <div className="pipeline-card"><span>02</span><h4>Landmark Extraction</h4><p>Extract 322 MediaPipe landmarks from each frame.</p></div>
        <div className="pipeline-card"><span>03</span><h4>LSTM Recognition</h4><p>Model temporal landmark sequences to recognize continuous gestures.</p></div>
        <div className="pipeline-card"><span>04</span><h4>Accessible Output</h4><p>Convert signs to text and speech, and text to animated signs.</p></div>
      </div>
    </div>
    <div className="findoc-block">
      <span className="eyebrow">02 / ACCESSIBILITY & RECOGNITION</span>
      <h3>Designed for bidirectional interaction.</h3>
      <div className="deployment-flow"><span>LIVE SIGN</span><b>→</b><span>MEDIAPIPE + LSTM</span><b>→</b><span>TEXT / SPEECH</span></div>
      <p className="findoc-muted">The reverse flow accepts text and generates an animated sign output, creating a two-way communication experience.</p>
    </div>
    <div className="findoc-footer">
      <div><span className="eyebrow">INDIAN SIGN LANGUAGE · ACCESSIBILITY</span><h3>Explore the project demo and code.</h3></div>
      <div className="findoc-actions">
        <a className="button button-primary" href="https://drive.google.com/file/d/1PRIt7V1zoxvZ5WHc2k3M8m6CyQAlh2g6/view" target="_blank" rel="noreferrer">View Demo <ArrowUpRight size={16} /></a>
        <a className="button button-ghost" href="https://github.com/yashmishra1234567890/ISL_to_text" target="_blank" rel="noreferrer">View GitHub <Github size={16} /></a>
      </div>
    </div>
  </div>
</section>

      <section className="experience-band" id="experience">
        <div className="section-wrap experience-inner">
          <div>
            <span className="eyebrow">03 / EXPERIENCE</span>
            <h2>Learning by building<br /><span>in real teams.</span></h2>
          </div>
          <div className="experience-detail">
            <div className="experience-icon"><BriefcaseBusiness size={22} /></div>
            <div>
              <span className="eyebrow">AI INTERN · MAY 2026 — JUNE 2026</span>
              <h3>Robro Systems</h3>
              <p>
                Worked as an AI Intern, contributing to applied AI development
                and gaining hands-on experience in a product engineering environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-wrap content-section" id="achievements">
        <SectionHeading
          eyebrow="04 / RECOGNITION"
          title="Competing, collaborating, winning."
          description="Three first-place hackathon achievements that reflect teamwork, execution, and problem-solving."
        />
        <div className="achievement-grid">
          {achievements.map((item, index) => (
            <motion.article
              className="achievement-card"
              key={item.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div className="achievement-image">
                {item.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.image} alt={`${item.title} certificate`} />
                ) : (
                  <div className="achievement-placeholder"><Trophy size={38} /><span>IEEE · VIRTUAL VISTA 2.0</span></div>
                )}
                <span className="winner-label"><Trophy size={13} /> {item.place}</span>
              </div>
              <div className="achievement-info">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                <div className="achievement-links">
                  {item.links.map((link) => (
                    <a href={link.url} key={link.label} target="_blank" rel="noreferrer">
                      {link.label} <ArrowUpRight size={13} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section-wrap content-section" id="skills">
        <SectionHeading
          eyebrow="05 / TOOLKIT"
          title="Tools I use to make things work."
          description="A practical stack across AI engineering, application development, and deployment."
        />
        <div className="skills-grid">
          {skills.map((group) => (
            <div className="skill-group" key={group.category}>
              <span className="eyebrow">{group.category}</span>
              <div className="tag-list">
                {group.items.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="patent-section">
        <div className="section-wrap patent-inner">
          <div className="patent-symbol"><FileText size={28} /></div>
          <div>
            <span className="eyebrow">INTELLECTUAL PROPERTY</span>
            <h2>SAARTHI1-7</h2>
            <p>Real-time Indian Sign Language (ISL) Translator · Patent filed 29 November 2024.</p>
          </div>
          <span className="patent-mark">PATENT</span>
        </div>
      </section>

      <section className="section-wrap contact-section" id="contact">

  <span className="eyebrow">06 / CONTACT</span>

  <h2>
    Have a problem
    <br />
    worth <span>building for?</span>
  </h2>

  <p>
    I&apos;m open to AI Engineer, Generative AI Engineer,
    and Machine Learning opportunities.
    Let&apos;s connect and build something meaningful.
  </p>

  <a
    className="button button-primary contact-button"
    href="mailto:yash.mishra0901@gmail.com"
  >
    <Mail size={17} />
    Get in touch
    <ArrowUpRight size={16} />
  </a>

  <div className="contact-socials">

    <a href="tel:+919575952651">
      <Phone size={18} />
      +91 95759 52651
    </a>

    <a href="mailto:yash.mishra0901@gmail.com">
      <Mail size={18} />
      Email
    </a>

    <a
      href="https://www.linkedin.com/in/yash-mishra-482939323/"
      target="_blank"
      rel="noreferrer"
    >
      <Linkedin size={18} />
      LinkedIn
    </a>

    <a
      href="https://github.com/yashmishra1234567890"
      target="_blank"
      rel="noreferrer"
    >
      <Github size={18} />
      GitHub
    </a>

    <a
      href="https://leetcode.com/u/yash09012005/"
      target="_blank"
      rel="noreferrer"
    >
      <Code2 size={18} />
      LeetCode
    </a>

    <a
      href="https://www.kaggle.com/yash09011"
      target="_blank"
      rel="noreferrer"
    >
      <Cpu size={18} />
      Kaggle
    </a>

  </div>

</section>

      <footer className="site-footer">
        <div className="section-wrap footer-inner">
          <a href="#home" className="brand">YM<span>.</span></a>
          <span>DESIGNED & BUILT BY YASH MISHRA · 2026</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}
