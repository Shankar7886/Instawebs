// Central place for business details. Values still marked PLACEHOLDER are hidden or highlighted on the site.
export const SITE = {
  name: "TripCore Technologies",
  shortName: "TripCore",
  tagline: "Shortlist software with confidence.",
  description:
    "An independent directory that helps businesses find, compare and shortlist the software they run on.",
  launchStatus: "pre-launch",
  domain: "tripcoretech.com",
  url: "https://tripcoretech.com",
  contact: {
    email: "santosh@tripcoretech.com",
    phone: "PLACEHOLDER: +91 00000 00000",
    address: "Plot No. 12, DDA Shopping Centre, Karampura, New Delhi, Delhi 110015, India",
    legalName: "Santosh Yadav, sole proprietor, trading as TripCore Technologies",
    proprietor: "Santosh Yadav",
    constitution: "Proprietorship",
    gstin: "07GZUPS6505K2ZE",
    grievanceOfficer: "Santosh Yadav, Proprietor",
    hosting: "Vercel Inc. (United States), which serves the site from data centres worldwide",
    jurisdiction: "New Delhi",
  },
  policyDates: {
    effective: "7 December 2026",
    updated: "7 December 2026",
  },
};

export const isPlaceholder = (value) => typeof value === "string" && value.startsWith("PLACEHOLDER");
