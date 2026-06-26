import { useNavigate } from "react-router";

const DIAGRAM_TYPES = [
  { label: "UML Class Diagram", route: "/uml-generator",  desc: "Model object-oriented system structure" },
  { label: "Flowchart",         route: "/flowcharts",     desc: "Visualise processes and decision flows" },
  { label: "ER Diagram",        route: "/er-diagrams",    desc: "Design relational database schemas" },
  { label: "Gantt Chart",       route: "/gantt-charts",   desc: "Plan and track project timelines" },
  { label: "Sequence Diagram",  route: "/sequence",       desc: "Show interactions between system actors" },
];

export default function NewDiagramPage() {
  const navigate = useNavigate();

  return (
    <main className="relative w-full h-full flex flex-col items-center justify-center gap-10 px-10">
      <div className="flex flex-col items-center gap-2 text-center">
        <h1
          className="text-[#131b2e] text-[32px] font-semibold tracking-[-0.32px] leading-10"
          style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
        >
          Create New Diagram
        </h1>
        <p
          className="text-[#6d7a77] text-base font-normal"
          style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
        >
          Choose a diagram type to get started
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6 w-full max-w-[800px]">
        {DIAGRAM_TYPES.map((type) => (
          <button
            key={type.route}
            onClick={() => navigate(type.route)}
            className="bg-white flex flex-col items-start gap-2 p-6 rounded-2xl border border-[#bcc9c6] hover:border-[#00685f] hover:shadow-[0px_4px_12px_rgba(0,104,95,0.1)] transition-all text-left group"
          >
            <div
              className="size-10 rounded-lg bg-[rgba(0,104,95,0.08)] group-hover:bg-[rgba(0,104,95,0.15)] flex items-center justify-center transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 14 14" fill="none">
                <path d="M6 8H0V6H6V0H8V6H14V8H8V14H6V8V8" fill="#00685f" />
              </svg>
            </div>
            <span
              className="text-[#131b2e] text-base font-semibold leading-6"
              style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
            >
              {type.label}
            </span>
            <span
              className="text-[#6d7a77] text-sm font-normal leading-5"
              style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
            >
              {type.desc}
            </span>
          </button>
        ))}
      </div>
    </main>
  );
}
