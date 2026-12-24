/** Nexus as layers: the modules sit on shared workflow, over systems you keep. */
const modules = ["Sales and customers", "Lending operations", "Vendors", "Finance", "Risk", "Reporting"];

export function PlatformStrata() {
  const bar = "border border-navy-line px-4 py-4 sm:px-6";
  return (
    <figure aria-labelledby="strata-caption">
      <div className="space-y-2">
        <ul aria-label="Planned modules" className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-6">
          {modules.map((m, i) => (
            <li key={m} className={`flex min-h-24 items-end border p-4 font-display font-semibold leading-snug ${i === 1 ? "border-accent-on-navy bg-accent-on-navy text-[#0b1426]" : "border-[#5d7296] bg-navy-2"}`}>{m}</li>
          ))}
        </ul>
        <div className={`${bar} bg-institutional`}>
          <p className="font-display font-semibold">Workflow orchestration</p>
          <p className="mt-0.5 text-[0.95rem] text-on-navy">Approvals, deadlines, permissions, scoped AI agents and one action history</p>
        </div>
        <div className={bar}>
          <p className="font-display font-semibold">Integration hub</p>
          <p className="mt-0.5 text-[0.95rem] text-on-navy">APIs, controlled connectors and secure imports</p>
        </div>
        <div className={`${bar} border-dashed`}>
          <p className="font-display font-semibold">Systems you keep</p>
          <p className="mt-0.5 text-[0.95rem] text-on-navy">CRM, loan origination and management, accounting, core banking</p>
        </div>
      </div>
      <figcaption id="strata-caption" className="mt-4 text-sm text-on-navy">Target design. Lending is highlighted to show that one module could be switched on alone. None of the modules is built yet.</figcaption>
    </figure>
  );
}
