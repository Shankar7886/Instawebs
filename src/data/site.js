// Central place for company details. Replace every value marked PLACEHOLDER before launch.
export const SITE = {
  name: "TripCore Technologies",
  shortName: "TripCore",
  tagline: "Shortlist software with confidence.",
  description:
    "An independent directory that helps businesses find, compare and shortlist the software they run on.",
  launchStatus: "pre-launch",
  contact: {
    email: "PLACEHOLDER: hello@your-domain.com",
    phone: "PLACEHOLDER: +91 00000 00000",
    address: "PLACEHOLDER: registered office address",
    legalName: "PLACEHOLDER: registered legal entity name",
    grievanceOfficer: "PLACEHOLDER: name and designation",
    hosting: "PLACEHOLDER: hosting provider and country",
  },
  policyDates: {
    effective: "PLACEHOLDER: effective date",
    updated: "PLACEHOLDER: last updated date",
  },
};

export const isPlaceholder = (value) => typeof value === "string" && value.startsWith("PLACEHOLDER");
