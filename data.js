export const TODAY = "Fri 18 Dec";
export const APPS = { projects: "Projects", clients: "Clients", finance: "Finance", hiring: "Hiring", sales: "Sales" };
export const ROLES = { everyone: ["projects","clients","finance","hiring","sales"], editor: ["projects","clients"], accounts: ["finance","clients"] };
export const CLIENTS = [
  { id: "sunrise", name: "Sunrise Foods", contact: "Anita Rao", msg: { when: "Today, 9:42", text: "Can we move the chai shoot to Monday? Legal hasn’t cleared the pack shot yet." },
    facts: { projects: "3 active · 1 late", clients: "Last call Dec 9", finance: "₹4.2L outstanding", hiring: "1 editor role open", sales: "Renewal Jan 31" } },
  { id: "kestrel", name: "Kestrel Motors", contact: "Dev Malhotra", msg: { when: "Yesterday, 6:10 pm", text: "Approved the EV teaser cut. Please send the final invoice before year end." },
    facts: { projects: "2 active", clients: "Last call Dec 14", finance: "₹0 outstanding", hiring: "No open roles", sales: "Upsell: social pack" } },
  { id: "bloom", name: "Bloom Skincare", contact: "Tara Singh", msg: { when: "Mon, 11:20", text: "We still haven’t received the revised storyboard. Launch date stays Jan 12." },
    facts: { projects: "4 active · 2 late", clients: "Last call Dec 2", finance: "₹1.8L overdue", hiring: "1 designer role open", sales: "Contract expires Feb 15" } },
];
// d = days until due (negative = late). waiting = who must act next.
export const ITEMS = [
  { c:"sunrise", app:"projects", t:"Chai shoot: pack shot approval", waiting:"client", d:-2 },
  { c:"sunrise", app:"projects", t:"Oats thumbnails x3, final export", waiting:"us", d:0 },
  { c:"sunrise", app:"finance", t:"Invoice #218 for Dec edits", waiting:"client", d:-5 },
  { c:"sunrise", app:"sales", t:"Renewal proposal draft", waiting:"us", d:6 },
  { c:"sunrise", app:"hiring", t:"Shortlist freelance editors", waiting:"us", d:2 },
  { c:"kestrel", app:"projects", t:"EV teaser final delivery", waiting:"us", d:1 },
  { c:"kestrel", app:"finance", t:"Send final invoice", waiting:"us", d:0 },
  { c:"kestrel", app:"sales", t:"Social pack upsell call", waiting:"client", d:4 },
  { c:"bloom", app:"projects", t:"Revised storyboard", waiting:"us", d:-3 },
  { c:"bloom", app:"projects", t:"Glow campaign copy sign-off", waiting:"client", d:-1 },
  { c:"bloom", app:"finance", t:"Invoice #204 overdue", waiting:"client", d:-12 },
  { c:"bloom", app:"hiring", t:"Interview designer, 3 pm", waiting:"us", d:0 },
  { c:"bloom", app:"sales", t:"Contract renewal terms", waiting:"client", d:8 },
  { c:"bloom", app:"clients", t:"Book Jan kickoff call", waiting:"us", d:5 },
];
