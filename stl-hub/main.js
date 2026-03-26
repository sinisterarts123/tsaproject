// ── MOBILE NAV ──
function toggleNav() {
  document.getElementById("navLinks").classList.toggle("open");
}

// ── SCROLL REVEAL ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
}, { threshold: 0.08 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// ── RESOURCE DATA (Real St. Louis Organizations) ──
const resources = [
  // FOOD
  {
    name: "Operation Food Search",
    cat: "Food",
    desc: "Missouri's largest independent food bank, established in 1981. Serves over 200,000 individuals monthly through emergency food distribution, Operation Backpack, nutrition education, summer meals, and the Fresh Rx prescription food program.",
    address: "1644 Lotsie Blvd, St. Louis, MO 63132",
    hours: "Mon–Fri: 8AM–5PM",
    phone: "(314) 726-5355",
    website: "operationfoodsearch.org"
  },
  {
    name: "United Way 2-1-1 Hotline",
    cat: "Food",
    desc: "A 24/7 emergency referral service operated by United Way of Greater St. Louis. Connects callers with nearby food pantries, meal programs, and hunger relief agencies serving St. Louis city and county.",
    address: "910 N 11th St, St. Louis, MO 63101",
    hours: "Mon-Fri: 8AM-5PM | Line: 24/7",
    phone: "Dial 2-1-1",
    website: "helpingpeople.org"
  },
  {
    name: "Peter & Paul Community Services",
    cat: "Food",
    desc: "Provides emergency food assistance, shelter, and supportive services for homeless and low-income individuals in the St. Louis area. Operates with city support as an emergency shelter provider.",
    address: "2612 Wyoming St, St. Louis, MO 63118",
    hours: "Mon-Fri: 8AM-5:30PM",
    phone: "(314) 558-7111",
    website: "ppcsinc.org"
  },

  // HEALTH
  {
    name: "Affinia Healthcare",
    cat: "Health",
    desc: "Federally qualified health center offering primary care, dental, behavioral health, and pharmacy services to uninsured and underinsured St. Louis residents on a sliding-fee scale.",
    address: "1717 Biddle St, St. Louis, MO 63106",
    hours: "Mon–Fri: 8:30AM–5:30PM",
    phone: "(314) 814-8700",
    website: "affiniahealthcare.org"
  },
  {
    name: "American Red Cross of Greater St. Louis",
    cat: "Health",
    desc: "Provides disaster relief, blood services, health and safety training, and emergency social services to St. Louis area residents and military families.",
    address: "4050 Lindell Blvd, St. Louis, MO 63108",
    hours: "Mon–Fri: 9AM–5PM",
    phone: "(314) 516-2800",
    website: "redcross.org"
  },
  {
    name: "Nurses for Newborns",
    cat: "Health",
    desc: "Provides home-visiting nurse services to at-risk mothers and newborns throughout the St. Louis region, supporting healthy infant development and maternal health.",
    address: "3 Sunnen Dr, Maplewood, MO",
    hours: "Mon–Fri: 9AM–5PM",
    phone: "(314) 544-3433",
    website: "nursesfornewborns.org"
  },

  // MENTAL HEALTH
  {
    name: "Provident Behavioral Health",
    cat: "Mental Health",
    desc: "Founded in 1860, one of St. Louis's oldest behavioral health agencies. Offers counseling, psychiatric services, and 24/7 crisis intervention across six metro locations. Sliding fee scale and many insurance plans accepted.",
    address: "2650 Olive St, St. Louis, MO 63103",
    hours: "Mon–Fri: 9AM–5PM | Crisis Line: 24/7",
    phone: "Appts: (314) 533-8200 | Crisis: (314) 647-4357",
    website: "providentstl.org"
  },
  {
    name: "NAMI St. Louis",
    cat: "Mental Health",
    desc: "National Alliance on Mental Illness affiliate providing free education programs, support groups, and advocacy for individuals and families affected by mental illness in the St. Louis region.",
    address: "12125 Woodcrest Executive Dr ste 205, St. Louis, MO 63141",
    hours: "Mon–Fri: 9AM–5PM",
    phone: "(314) 962-4670",
    website: "namistl.org"
  },
  {
    name: "Saint Louis Counseling",
    cat: "Mental Health",
    desc: "Provides affordable outpatient mental health counseling to children, adults, and families. Accepts Medicaid, Medicare, and most private insurance. Sliding fee scale available.",
    address: "St. Louis City and County Locations",
    hours: "Mon-Thu: 8AM–8PM, Fri: 8AM-4PM, Sat: 9AM-2PM",
    phone: "(314) 544-3800",
    website: "saintlouiscounseling.org"
  },

  // HOUSING
  {
    name: "Covenant House Missouri",
    cat: "Housing",
    desc: "The only housing provider in St. Louis openly accepting youth ages 16–24 experiencing homelessness. Provides emergency shelter, transitional housing, mental and physical health care, education, employment services, and wraparound support — all at no cost.",
    address: "2727 Kingshighway Blvd, St. Louis, MO 63113",
    hours: "Emergency Services: 24/7",
    phone: "(314) 533-2241",
    website: "covenanthousemo.org"
  },
  {
    name: "Doorways",
    cat: "Housing",
    desc: "Provides safe, stable housing and supportive services for St. Louis residents who are homeless or at risk of homelessness. Funded by the City of St. Louis as an emergency shelter provider.",
    address: "1101 N. Jefferson Ave, St. Louis, MO 63106",
    hours: "Mon-Fri: 8:30AM-5PM",
    phone: "(314) 535-5600",
    website: "doorwayshousing.org"
  },
  {
    name: "Justine Petersen Housing & Reinvestment",
    cat: "Housing",
    desc: "Non-profit supporting homeownership and financial stability for low-to-moderate income St. Louis residents through micro-lending, credit building, and homebuyer education.",
    address: "1023 N. Grand Blvd, St. Louis, MO 63106",
    hours: "Mon–Fri: 8:30AM–5PM",
    phone: "(314) 533-2411",
    website: "justinepetersen.org"
  },

  // EDUCATION
  {
    name: "St. Louis Public Library — Adult Literacy",
    cat: "Education",
    desc: "The St. Louis Public Library provides free adult literacy tutoring, GED preparation, English Language Learning (ELL), digital skills, and workforce development resources at branches citywide.",
    address: "Multiple Branch Locations — St. Louis, MO",
    hours: "Varies by branch",
    phone: "(314) 241-2288",
    website: "slpl.org"
  },
  {
    name: "Ready Readers",
    cat: "Education",
    desc: "Prepares at-risk children in the St. Louis area for kindergarten through a volunteer-based early literacy program, placing trained volunteers in childcare centers and Head Start programs.",
    address: "10404 Baur Blvd Suite H, St. Louis, MO 63132",
    hours: "Mon–Fri: 10AM–4PM",
    phone: "(314) 564-8070",
    website: "readyreaders.org"
  },
  {
    name: "Homework Helpers Program — St. Louis Public Library",
    cat: "Education",
    desc: "Free homework help for K–12 students offered through the St. Louis Public Library system at multiple branch locations. Staffed by trained volunteers and library staff.",
    address: "Multiple Branch Locations — St. Louis, MO",
    hours: "Mon–Thu: 3:30PM–5:30PM (school year)",
    phone: "(314) 241-2288",
    website: "slpl.org"
  },

  // EMPLOYMENT
  {
    name: "Employment Connection",
    cat: "Employment",
    desc: "St. Louis's largest publicly funded workforce development organization. Offers free job placement, career coaching, resume assistance, skills training, and employer connections for job seekers and workers in transition.",
    address: "Brenda Mahr Building, 2838 Market St, St. Louis, MO 63103",
    hours: "Mon–Fri: 8AM–5PM",
    phone: "(314) 333-5627",
    website: "employmentstl.org"
  },
  {
    name: "Mission: St. Louis — Beyond Jobs",
    cat: "Employment",
    desc: "Workforce development program providing job readiness training, soft skills coaching, employment placement, and ongoing mentorship for individuals in St. Louis seeking economic self-sufficiency.",
    address: "3108 N. Grand Blvd, St. Louis, MO 63107",
    hours: "Mon–Fri: 9AM–5PM",
    phone: "(314) 534-1188",
    website: "missionstl.org"
  },

  // YOUTH
  {
    name: "Boys & Girls Clubs of Greater St. Louis",
    cat: "Youth",
    desc: "Provides after-school programs, summer camps, mentoring, and youth development opportunities for children and teens across multiple St. Louis locations. Programs include education support, arts, sports, and career exploration.",
    address: "Multiple Locations — St. Louis City &amp; County",
    hours: "Mon–Fri: 3PM–8PM (school year)",
    phone: "(314) 335-8000",
    website: "bgcstl.org"
  },
  {
    name: "Big Brothers Big Sisters of Eastern Missouri",
    cat: "Youth",
    desc: "Matches children ages 6–18 facing adversity with caring adult mentors in St. Louis. Provides one-to-one mentoring relationships proven to improve academics, resilience, and future opportunity.",
    address: "501 N. Grand Blvd, St. Louis, MO 63103",
    hours: "Mon–Fri: 8:30AM–5PM",
    phone: "(314) 361-5900",
    website: "bbbsemo.org"
  },
  {
    name: "Annie Malone Children & Family Services",
    cat: "Youth",
    desc: "Provides child welfare services, foster care, therapeutic services, and family support programs for vulnerable children and families in the St. Louis community since 1888.",
    address: "2612 Annie Malone Dr, St. Louis, MO 63113",
    hours: "Mon–Fri: 9AM–5PM",
    phone: "(314) 531-0120",
    website: "anniemalone.com"
  },

  // SENIORS
  {
    name: "Cardinal Ritter Senior Services",
    cat: "Seniors",
    desc: "Provides a continuum of care for older adults in the St. Louis Archdiocese including independent and assisted living, memory care, social services, homemaker support, nutrition, and transportation programs.",
    address: "7601 Watson Rd, St. Louis, MO 63119",
    hours: "Mon–Fri: 8AM–5PM",
    phone: "(314) 961-8000",
    website: "cardinalritterseniorservices.org"
  },
  {
    name: "Oasis Institute",
    cat: "Seniors",
    desc: "National non-profit with strong St. Louis roots providing lifelong learning, health, and volunteer programs for adults 50 and older. Offers classes, fitness programs, and tutoring volunteer opportunities.",
    address: "50 Gay Ave, Clayton, MO 63105",
    hours: "Mon–Fri: 9AM–5PM",
    phone: "(314) 862-4859",
    website: "oasisnet.org"
  },

  // LEGAL
  {
    name: "Legal Services of Eastern Missouri",
    cat: "Legal",
    desc: "Provides free civil legal assistance to low-income and elderly residents across 21 eastern Missouri counties. Covers housing, family law, domestic violence, immigration, public benefits, elder law, and consumer matters.",
    address: "701 Market St, St. Louis, MO 63101",
    hours: "Mon–Fri: 8:30AM–5PM",
    phone: "(314) 534-4200",
    website: "lsem.org"
  },
  {
    name: "Bar Association of Metropolitan St. Louis",
    cat: "Legal",
    desc: "BAMSL assists the public in obtaining legal services through its Lawyer Referral Service, connecting St. Louis residents with licensed attorneys for consultations and representation.",
    address: "319 N. 4th St Suite 100, St. Louis, MO 63102",
    hours: "Mon–Fri: 8:30AM–5PM",
    phone: "(314) 421-4134",
    website: "bamsl.org"
  }
];

// ── RENDER GRID ──
function getCatClass(cat) {
  const map = {
    "Food": "food", "Health": "health", "Mental Health": "mental",
    "Housing": "housing", "Education": "education", "Employment": "employment",
    "Youth": "youth", "Seniors": "seniors", "Legal": "legal", "Events": "events"
  };
  return map[cat] || "food";
}

let activecat = "All";

function renderGrid(filtered) {
  const grid = document.getElementById("hubGrid");
  if (!grid) return;
  const meta = document.getElementById("resultsMeta");
  if (meta) meta.innerHTML = `Showing <strong>${filtered.length}</strong> of <strong>${resources.length}</strong> resources`;
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="no-results"><h3>No resources found</h3><p>Try a different search term or remove a filter.</p></div>`;
    return;
  }
  grid.innerHTML = filtered.map(r => `
    <div class="resource-card">
      <div class="rc-top">
        <span class="rc-name">${r.name}</span>
        <span class="rc-tag tag-${getCatClass(r.cat)}">${r.cat}</span>
      </div>
      <p class="rc-desc">${r.desc}</p>
      <div class="rc-info">
        <span class="rc-info-item">Location: ${r.address}</span>
        <span class="rc-info-item">Hours: ${r.hours}</span>
        <span class="rc-info-item">Phone: ${r.phone}</span>
        ${r.website ? `<a href="https://${r.website}" class="rc-website" target="_blank" rel="noopener">${r.website}</a>` : ''}
      </div>
    </div>
  `).join("");
}

function applyFilters() {
  const input = document.getElementById("searchInput");
  const q = input ? input.value.toLowerCase() : "";
  const filtered = resources.filter(r => {
    const matchCat = activecat === "All" || r.cat === activecat;
    const matchQ = !q || r.name.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q) || r.cat.toLowerCase().includes(q);
    return matchCat && matchQ;
  });
  renderGrid(filtered);
}

// Init on resources page
const searchInput = document.getElementById("searchInput");
if (searchInput) {
  searchInput.addEventListener("input", applyFilters);
  renderGrid(resources); // default render
}

const filterBtns = document.getElementById("filterBtns");
if (filterBtns) {
  filterBtns.addEventListener("click", e => {
    if (!e.target.classList.contains("filter-btn")) return;
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    e.target.classList.add("active");
    activecat = e.target.dataset.cat;
    applyFilters();
  });
}
