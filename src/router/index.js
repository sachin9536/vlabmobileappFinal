


// import { createRouter, createWebHistory } from "vue-router";

// const routes = [
//   {
//     path: "/",
//     component: () => import("@/layouts/default/Default.vue"),
//     children: [
//       {
//         path: "",
//         name: "Home",
//         component: () => import("@/views/Home.vue"),
//       },
//       {
//         path: "college/:collegeLink",
//         name: "CollegeLabs",
//         component: () => import("@/components/CollegeLabs.vue"),
//         props: true,
//       },
//       {
//         path: "about",
//         name: "About",
//         component: () => import("@/views/About.vue"),
//       },
//       {
//         path: "contact",
//         name: "Contact",
//         component: () => import("@/views/ContactUs.vue"),
//       },
//       {
//         path: "outreach",
//         name: "OutreachPortal",
//         component: () => import("@/components/OutreachPortal.vue"),
//       },
//       {
//         path:"faq",
//         name: "Faq",
//         component: () => import("@/components/Faq.vue"),
//       },
//       {
//         path: "participating-institutes",
//         name: "ParticipatingInstitutes",
//         component: () => import("@/components/ParticipatingInstitutes.vue"),
//       },
//       {
//         path: "lab/:labName", // New route for Lab Details
//         name: "LabDetail",
//         component: () => import("@/components/LabDetail.vue"),
//         props: true, // Pass the labName as a prop
//       },
//     ],
//   },
// ];

// const router = createRouter({
//   history: createWebHistory(process.env.BASE_URL),
//   routes,
//   scrollBehavior(to, from, savedPosition) {
//     // If a saved position is available (like going back in history), use that position
//     if (savedPosition) {
//       return savedPosition;
//     } else {
//       // Otherwise, scroll to the top of the page
//       return { top: 0 };
//     }
//   }
// });

// export default router;
import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/",
    component: () => import("@/layouts/default/Default.vue"),
    children: [
      {
        path: "",
        name: "Home",
        component: () => import("@/views/Home.vue"),
      },
      {
        path: "college/:collegeLink",
        name: "CollegeLabs",
        component: () => import("@/components/CollegeLabs.vue"),
        props: true,
      },
      {
        path: "about",
        name: "About",
        component: () => import("@/views/About.vue"),
      },
      {
        path: "contact",
        name: "Contact",
        component: () => import("@/views/ContactUs.vue"),
      },
      {
        path: "outreach",
        name: "OutreachPortal",
        component: () => import("@/components/OutreachPortal.vue"),
      },
      {
        path: "faq",
        name: "Faq",
        component: () => import("@/components/Faq.vue"),
      },
      {
        path: "participating-institutes",
        name: "ParticipatingInstitutes",
        component: () => import("@/components/ParticipatingInstitutes.vue"),
      },
       {
      path: "lab/:labName", // New route for Lab Details
         name: "LabDetail",
         component: () => import("@/components/LabDetail.vue"),
         props: true, // Pass the labName as a prop
       },
       {
        path: "/search-lab/:labName/:instituteName/:labLink",
        name: "SearchResult", // Changed route name to match component
        component: () => import("@/components/SearchResult.vue"), // Update component path
        props: (route) => ({
          labName: decodeURIComponent(route.params.labName),
          instituteName: decodeURIComponent(route.params.instituteName),
          labLink: decodeURIComponent(route.params.labLink)
        }),
      }
    ],
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  },
});

export default router;
