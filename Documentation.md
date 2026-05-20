VLab Mobile App — Project Documentation (Clean Markdown)
1. Project Overview
1.1 Introduction

The VLab Mobile App is a cross-platform application designed to provide automated integration and display of college and lab information from vlab.co.in.
It aims to make virtual lab resources accessible through a clean, responsive, and mobile-friendly UI.

1.2 Key Features

Cross-platform support (Android & iOS)

Automated web-scraping of colleges and labs

College → Lab navigation system

Iframe-based virtual lab access

Search functionality (labs & colleges)

Responsive UI/UX design

Lab areas categorization

Mobile back-button logic for smooth navigation

1.3 Technology Stack
Layer	Technology
Frontend Framework	Vue.js 3
UI Framework	Vuetify 3
Routing	Vue Router
State Management	Reactive Store (Vue)
Build Tool	Vite
Styling	SASS, Bootstrap
Icons	FontAwesome, Material Icons
Mobile Runtime	Capacitor
Data Scraping	Puppeteer
Bundling Target	Web + Android + iOS

2. Project Structure
vlabmobileapp/
├── src/
│   ├── assets/
│   ├── components/
│   ├── layouts/
│   ├── plugins/
│   ├── router/
│   ├── styles/
│   ├── views/
│   ├── App.vue
│   ├── main.js
│   └── store.js
├── public/
│   ├── assets/
│   ├── logos/
│   └── VlabsAreas/
├── android/
├── ios/
└── dist/

2.2 Important Files
File	Purpose
src/main.js	App entry point
src/App.vue	Root layout + mobile back button handling
src/store.js	Global state (reactive)
src/plugins/scraper.js	College & lab scraping logic
src/plugins/VlabsAreas.js	Lab-area scraping logic
src/router/index.js	Route definitions
src/layouts/default/Default.vue	Base layout

3. Data Scraping System
3.1 Overview

The app uses Puppeteer to scrape:

Colleges

Labs of each college

Contact details

Lab areas/categories

3.2 Scraping Components
3.2.1 College & Lab Scraper (scraper.js)

Key functions:

const scrapeColleges = async () => { ... };
const scrapeLabsForCollege = async (college) => { ... };
const scrapeContactInfoForCollege = async (college) => { ... };
const scrapeAll = async () => { ... };

3.2.2 Lab Area Scraper (VlabsAreas.js)

Examples:

const labAreas = [
  { name: "Electronics & Communications", link: "..." },
  { name: "Computer Science & Engineering", link: "..." }
];


Core functions:

async function scrapeLabInfo(page, labLink) { ... }
async function scrapeAllLabs() { ... }

3.3 Data Output

Scraped JSON files stored under public/:

colleges.json

labs_[COLLEGE].json

all_labs.json

VlabsAreas/[AREA_NAME].json

4. Routing System
4.1 Route Configuration

Core routes:

const routes = [
  {
    path: "/",
    component: () => import("@/layouts/default/Default.vue"),
    children: [
      { path: "", name: "Home", component: () => import("@/views/Home.vue") },
      { path: "college/:collegeLink", name: "CollegeLabs", component: () => import("@/components/CollegeLabs.vue"), props: true },
      { path: "about", name: "About", component: () => import("@/views/About.vue") },
      { path: "contact", name: "Contact", component: () => import("@/views/ContactUs.vue") },
      { path: "outreach", name: "OutreachPortal", component: () => import("@/components/OutreachPortal.vue") },
      { path: "faq", name: "Faq", component: () => import("@/components/Faq.vue") },
      { path: "participating-institutes", name: "ParticipatingInstitutes", component: () => import("@/components/ParticipatingInstitutes.vue") },
      { path: "lab/:labName", name: "LabDetail", component: () => import("@/components/LabDetail.vue"), props: true },
      { 
        path: "/search-lab/:labName/:instituteName/:labLink",
        name: "SearchResult",
        component: () => import("@/components/SearchResult.vue"),
        props: (route) => ({
          labName: decodeURIComponent(route.params.labName),
          instituteName: decodeURIComponent(route.params.instituteName),
          labLink: decodeURIComponent(route.params.labLink)
        }),
      },
    ]
  }
];

4.2 Mobile Back Button Handling

Back-button logic inside App.vue:

If iframe open → close iframe

If in college page → go Home

If in Home → double-press exits the app

Else → normal navigation

5. Component Architecture
5.1 Layout Components
Component	Purpose
Default.vue	Navigation drawer, app bar, responsive layout
5.2 View Components
Component	Features
Home.vue	Hero section, search, colleges list, areas, announcements
About.vue	Mission, background
ContactUs.vue	Form + contact details
5.3 Feature Components
Component	Purpose
CollegeLabs.vue	Labs for a college, contact info, iframe view, "Back to Home" button
LabDetail.vue	Lab details, references, syllabus, iframe, bottom "Back to Home" button
SearchResult.vue	Lab search results, inline "Back to Home" link
VirtualLabAreas.vue	Lab areas grid
ParticipatingInstitutes.vue	Institute listing
HeroCarousel.vue	Banner carousel
ObjectivesPhilosophy.vue	Mission/goals section
AnnouncementAndTestimonials.vue	Announcements + testimonials
UsageInfo.vue	Guidelines, help
Footer.vue	Footer links & copyright
6. State Management
6.1 Global Store
export const store = reactive({
  isIframeOpen: false
});

6.2 Component Local State Example
const collegeName = ref('');
const labs = ref([]);
const contactInfo = ref(null);
const currentLabLink = ref('');

7. Mobile Integration With Capacitor
7.1 Back Button Logic
App.addListener('backButton', handleBackButton);

7.2 Mobile Features

Touch-optimized UI

Mobile navbar & drawer

Responsive grids

Iframe integration

Android hardware back-button support

8. Data Flow
8.1 Loading JSON Data
const response = await fetch("/colleges.json");
const data = await response.json();

8.2 Rendering Example
<li v-for="lab in labs" :key="lab.link">
  <a @click.prevent="openLab(lab.link)">{{ formatLabName(lab.text) }}</a>
</li>

9. UI/UX Design Principles

Mobile-first

Responsive grids

Consistent typography

Clean layouts using Vuetify

Accessible interactions

10. Adding New Features
10.1 Adding Components

Create component

Add logic & template

Register a route if needed

Add to parent component

10.2 Integrating New Data

Update scraper

Generate JSON

Load via fetch

Display in UI

10.3 Mobile Considerations

Navigation flow

Performance

Touch interactions

Back handling