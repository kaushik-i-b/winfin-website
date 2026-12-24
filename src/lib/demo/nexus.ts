/** Planned Nexus modules and the workflows that would link them. A design, not a build. */
export type ModuleId = "sales" | "lending" | "vendors" | "finance" | "risk" | "workflow" | "reporting";

export const modules: { id: ModuleId; name: string; scope: string[]; needs: ModuleId[]; connects: string }[] = [
  { id: "sales", name: "Sales and customers", scope: ["Leads, pipeline and branch targets", "DSA referrals and commissions", "Customer history and escalations"], needs: ["workflow"], connects: "CRM, telephony" },
  { id: "lending", name: "Lending operations", scope: ["Application intake and document checks", "Verification evidence for the credit analyst", "Loan and instalment views from your loan system"], needs: ["workflow", "risk", "vendors"], connects: "Loan origination and management systems" },
  { id: "vendors", name: "Vendors", scope: ["Due diligence and empanelment", "Contracts, renewals and service levels", "Scorecards and invoice exceptions"], needs: ["workflow", "finance"], connects: "Document storage, accounting" },
  { id: "finance", name: "Finance", scope: ["Purchase orders, invoices and expenses", "Budget approvals", "Reconciliation exceptions"], needs: ["workflow"], connects: "Accounting or ERP" },
  { id: "risk", name: "Risk", scope: ["Policy register and reviews", "Control exceptions", "Audit evidence"], needs: ["workflow"], connects: "Policy documents, audit records" },
  { id: "reporting", name: "Reporting", scope: ["Branch and department measures", "Exception inbox", "Scheduled reports"], needs: ["sales", "lending", "vendors", "finance", "risk"], connects: "Data warehouse or exports" },
  { id: "workflow", name: "Workflow orchestration", scope: ["Maker-checker approvals", "Task routing and deadlines", "AI agents limited to approved tools"], needs: [], connects: "Identity provider" },
];

export const branches = [
  { name: "Branch A", target: 120, actual: 126 },
  { name: "Branch B", target: 100, actual: 71 },
  { name: "Branch C", target: 90, actual: 84 },
  { name: "Branch D", target: 75, actual: 78 },
];

export const findings: [string, string][] = [
  ["Sales", "14 qualified leads have had no follow-up for five days."],
  ["Vendors", "Field verification is taking nine days against an agreed four."],
  ["Reporting", "Branch B is at 71% of its target. The other three are above 90%."],
];
