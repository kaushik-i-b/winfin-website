/**
 * The only maturity labels used on the site. A capability moves up a level
 * when there is evidence for it in a product repository or a signed-off test.
 */
export const productStatus = {
  available: "Available",
  development: "In development",
  planned: "Planned",
} as const;
export type ProductStatus = keyof typeof productStatus;

export const capabilityStatus = {
  built: { label: "Built", note: "In the code and covered by automated tests. Demonstrated in simulation, not yet on live customer traffic." },
  unverified: { label: "Built, not yet live-tested", note: "The code exists and passes contract tests, but has not been run against the real external service." },
  partial: { label: "Partly built", note: "Some of it is built and tested. The line beside it says which part." },
  pilot: { label: "Pilot scope", note: "Proposed for first pilots. Confirmed with each pilot customer before work starts." },
  planned: { label: "Planned", note: "On the roadmap. Not built." },
} as const;
export type CapabilityStatus = keyof typeof capabilityStatus;

export const controlStatus = {
  implemented: { label: "Implemented", note: "Exists in the named product today and is covered by automated tests." },
  planned: { label: "Planned", note: "Not built yet. We will tell you before a pilot whether it is ready." },
  deployment: { label: "Depends on deployment", note: "Set by where and how the product is hosted, and agreed with you." },
} as const;
export type ControlStatus = keyof typeof controlStatus;
