// Recruiters look for these first. Each part appears on the page once you fill it in.

// Put your CV in the public folder and write its path here, e.g. "/pranay-shakya-cv.pdf"
export const resume = "";

// Work done on the job. Keep bank and client names out of it.
export const work = [
  "Built the entire receive-remittance backend for a major commercial bank in Nepal",
  "Worked on remittance integrations with other leading banks in Nepal",
  "Worked on account checks that verify the holder's name and account number using ISO messaging",
  "Work day to day with core Java, Spring Boot, Git and the command line, plus server tools such as PuTTY and WinSCP",
];

// The story behind the first point above. Set to null to hide it. No names, message formats or security details.
export const caseStudy = {
  title: "Case study: receiving a remittance",
  intro:
    "A major commercial bank in Nepal needed a backend for remittances received through its app. Working to my organization's requirements, I built all of it: a web service written from scratch in core Java.",
  steps: [
    { title: "Request", text: "The app asks the service to pay a remittance." },
    { title: "Lock", text: "The transaction is locked under its unique reference number." },
    { title: "Check", text: "The name and account number are checked over ISO messaging." },
    { title: "Pay", text: "The money is received, and only then is the lock released." },
  ],
  points: [
    { title: "Never paid twice", text: "The lock and the unique reference stop a second payment while the first is in progress." },
    { title: "Errors stop the payment", text: "If a check fails, the transaction goes no further." },
    { title: "No reply from the bank", text: "Staff settle it by hand, so the system never has to guess." },
    { title: "Everything is recorded", text: "Each transaction is logged, so there is a trail to follow." },
  ],
  result: "It is live today, running on the bank's own servers and managed by the bank's team.",
};

// { course: "", school: "", dates: "" }
export const education = [];
