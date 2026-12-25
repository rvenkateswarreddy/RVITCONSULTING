import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { createPageMetadata } from "@/app/seo";
import { modules, projects, assessments, tools } from "./curriculum";
import "./training.css";

const description = "An 18-week Python, GenAI and Agentic AI training program: approximately 205 curriculum hours, eight modules, and three industry-grade capstones with LangChain, LangGraph and MCP.";
const baseMetadata = createPageMetadata("Python, GenAI & Agentic AI Training", description, "/generative-ai-training");
export const metadata = {
  ...baseMetadata,
  openGraph: { ...baseMetadata.openGraph, images: [{ url: "/assets/media/gen-ai-training-poster.png", width: 1536, height: 1024, alt: "RV IT Consulting Generative AI Training" }] },
  twitter: { ...baseMetadata.twitter, images: ["/assets/media/gen-ai-training-poster.png"] },
};

const faqs = [
  ["Who is this training for?", "Developers, data analysts and engineers moving into GenAI roles. Basic programming exposure helps but is not required: the program starts with Python for data and AI work."],
  ["How long is the program?", "The curriculum spans 18 weeks and lists approximately 205 hours across eight modules and three capstones. The PDF specifies three 3-hour sessions per week; contact RV IT to confirm the session timetable and how the full curriculum hours are allocated."],
  ["How much of the training is hands-on?", "The stated format is 40% theory and 60% hands-on labs, with weekly assignments, module quizzes and three capstones. Foundations are kept lean so roughly 60% of the program focuses on GenAI and agentic applications."],
  ["What projects will I complete?", "Enterprise Knowledge Assistant, Multi-Agent IT Operations Copilot, and Intelligent Insurance Claims Processing Agent. Deliverables include repositories, deployed demos, evaluation datasets and reports, architecture diagrams and presentations. Capstone metrics are assessment targets, not guaranteed production outcomes."],
  ["What are the certification requirements?", "The curriculum requires an overall score of at least 70% and submission of all three capstones. Assessment weights and the capstone rubric are listed below."],
  ["What are the fees, batch dates and access requirements?", "Contact RV IT for fees, current batch dates, delivery arrangements and required software or API accounts. These details are not specified in the curriculum."],
];

export default function GenerativeAITrainingPage() {
  return (
    <div className="ai-course">
      <section className="site-container ai-course-hero">
        <div><Link className="ai-course-back" href="/corporate-trainings">Learning / Generative AI</Link><p className="ai-course-label">PYTHON → GENAI → AGENTIC AI</p>
          <h1>Python, GenAI &amp;<br /><em>Agentic AI training.</em></h1>
          <p className="ai-course-lead">From Python fundamentals to building and deploying agentic AI systems. Learn through hands-on labs and real-time projects with LangChain, LangGraph and Model Context Protocol (MCP).</p>
          <div className="ai-course-actions">
            <Link className="ai-course-button" href="/contactus?service=generative-ai-training">Enquire about training <ArrowUpRight size={19} aria-hidden /></Link>
            <a className="ai-course-download" href="/assets/training/rv-it-python-genai-agentic-ai-curriculum.pdf" download>Download full curriculum (PDF) <Download size={18} aria-hidden /></a>
          </div>
        </div>
        <Image src="/assets/media/gen-ai-training-poster.webp" width={1536} height={1024} alt="RV IT Consulting Generative AI Training. Practical skills for professionals and teams." priority sizes="(max-width: 900px) 100vw, 45vw" />
      </section>
      <dl className="site-container ai-course-facts">
        {[["18", "weeks"], ["~205", "curriculum hours"], ["8", "learning modules"], ["3", "industry-grade capstones"]].map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <nav className="site-container ai-course-nav" aria-label="Training page sections"><a href="#curriculum">Course modules</a><a href="#projects">Real-time projects</a><a href="#approach">Tools &amp; learning outcomes</a><a href="#assessment">Assessment</a><a href="#questions">FAQs</a></nav>
      <section className="site-container ai-course-section" id="curriculum">
        <p className="ai-course-label">THE COMPLETE LEARNING PATH</p><h2>Eight modules. From Python to agents.</h2>
        <p className="ai-course-intro">Designed for developers, data analysts and engineers moving into GenAI roles. Explore the topics and practical work in each module. The downloadable October 2026 curriculum includes the full unit-by-unit hour breakdown.</p>
        <div className="ai-course-modules">{modules.map((module, i) => (
          <details className="ai-course-module" key={module.title} open={i === 0}>
            <summary><span className="ai-course-module-title"><small>MODULE {String(i + 1).padStart(2, "0")}</small><strong>{module.title}</strong></span><span className="ai-course-module-time">Weeks {module.weeks} · {module.hours} hours</span></summary>
            <div className="ai-course-module-body"><p>{module.note}</p><ul>{module.topics.map(topic => <li key={topic}>{topic}</li>)}</ul><div className="ai-course-lab"><h3>Labs &amp; assessment</h3><p>{module.labs}</p></div></div>
          </details>
        ))}</div>
      </section>
      <section className="ai-course-projects" id="projects"><div className="site-container ai-course-section">
        <p className="ai-course-label">THREE INDUSTRY-GRADE CAPSTONES</p><h2>Real-time projects.<br /><em>Portfolio-ready experience.</em></h2>
        <p className="ai-course-intro">Build systems with access controls, human approval, evaluation and observability. Each capstone includes a working implementation, documented results and a demo. The metrics below are curriculum evaluation targets.</p>
        <div className="ai-course-capstones">{projects.map((project, i) => <article key={project.title}>
          <p className="ai-course-skills">CAPSTONE {i + 1} · Weeks {project.weeks} · {project.hours} hours</p><h3>{project.title}</h3><p>{project.body}</p>
          <ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
          <details><summary>Tech stack, evaluation targets &amp; deliverables</summary><h4>Tech stack</h4><p>{project.stack}</p><h4>Evaluation targets</h4><p>{project.targets}</p><h4>What you deliver</h4><p>{project.deliverables}</p></details>
        </article>)}</div>
      </div></section>
      <section className="site-container ai-course-section" id="approach"><p className="ai-course-label">BUILD, EVALUATE AND DEPLOY</p><h2>Skills you can put to work.</h2>
        <ul className="ai-course-outcomes">{["Write clean Python for data handling, APIs and async workloads.", "Explain core ML/DL concepts, Transformers and LLM behavior.", "Build RAG with hybrid search, reranking, citations and measured quality.", "Create tool-using agents and stateful LangGraph workflows with approval and persistence.", "Expose and consume tools through MCP servers.", "Deploy AI apps with guardrails, observability, evaluation and cost/latency controls."].map(outcome => <li key={outcome}>{outcome}</li>)}</ul>
        <h3>Tools you’ll work with</h3><ul className="ai-course-tools">{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
        <p className="ai-course-intro">Learning format: 40% theory and 60% hands-on labs, weekly assignments, module quizzes and three capstones. Leave with three portfolio-ready GitHub projects, deployed demos and evaluation reports to discuss in interviews.</p>
      </section>
      <section className="site-container ai-course-section" id="assessment"><p className="ai-course-label">ASSESSMENT &amp; CERTIFICATION</p><h2>Demonstrate what you can build.</h2><p className="ai-course-intro">Certification requires an overall score of 70% or more and submission of all three capstones.</p>
        <table className="ai-course-assessment"><caption>Assessment weighting</caption><thead><tr><th scope="col">Component</th><th scope="col">Weight</th></tr></thead><tbody>{assessments.map(([name, weight]) => <tr key={name}><th scope="row">{name}</th><td>{weight}</td></tr>)}</tbody></table>
        <p className="ai-course-intro">Each capstone is scored on functionality (30%), architecture and code quality (20%), evaluation results against targets (20%), security and guardrails (15%), and presentation and documentation (15%).</p>
      </section>
      <section className="site-container ai-course-section ai-course-faq" id="questions"><h2>Before you get started.</h2>{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
      <section className="site-container ai-course-contact"><div><h2>Start your Python-to-Agentic-AI journey.</h2><p>Ask about the next batch, fees and the confirmed session timetable.</p></div><Link className="ai-course-button" href="/contactus?service=generative-ai-training">Request training details <ArrowUpRight size={19} aria-hidden /></Link></section>
    </div>
  );
}
