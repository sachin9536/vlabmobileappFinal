// const puppeteer = require("puppeteer");
// const fs = require("fs");
// const path = require("path");

// const labAreas = [
//   {
//     name: "Electronics & Communications",
//     link: "https://www.vlab.co.in/broad-area-electronics-and-communications",
//   },
//   {
//     name: "Computer Science & Engineering",
//     link: "https://www.vlab.co.in/broad-area-computer-science-and-engineering",
//   },
//   {
//     name: "Electrical Engineering",
//     link: "https://www.vlab.co.in/broad-area-electrical-engineering",
//   },
//   {
//     name: "Mechanical Engineering",
//     link: "https://www.vlab.co.in/broad-area-mechanical-engineering",
//   },
//   {
//     name: "Chemical Engineering",
//     link: "https://www.vlab.co.in/broad-area-chemical-engineering",
//   },
//   {
//     name: "Biotechnology and Biomedical Engineering",
//     link: "https://www.vlab.co.in/broad-area-biotechnology-and-biomedical-engineering",
//   },
//   {
//     name: "Civil Engineering",
//     link: "https://www.vlab.co.in/broad-area-civil-engineering",
//   },
//   {
//     name: "Physical Sciences",
//     link: "https://www.vlab.co.in/broad-area-physical-sciences",
//   },
//   {
//     name: "Chemical Sciences",
//     link: "https://www.vlab.co.in/broad-area-chemical-sciences",
//   },
// ];

// // Function to scrape lab information from a given URL
// async function scrapeLabInfo(page, labLink) {
//   await page.goto(labLink, { waitUntil: "networkidle0" });

//   const labInfo = await page.evaluate(() => {
//     const labs = [];
//     const labElements = document.querySelectorAll(".row.row-flex.labs");

//     labElements.forEach((labElement) => {
//       const nameElement = labElement.querySelector(".col-md-9 h4");
//       const instituteElement = labElement.querySelector(".col-md-3 h4");
//       const refBooksElement = labElement.querySelector(".ref-book-detail");
//       const syllabusElement = labElement.querySelector(".syll-map-detail");

//       if (nameElement && instituteElement) {
//         const lab = {
//           name: nameElement.textContent.trim(),
//           institute: instituteElement.textContent.trim(),
//           referenceBooks: refBooksElement
//             ? refBooksElement.textContent.trim()
//             : "No reference books available",
//           syllabusMapping: syllabusElement
//             ? syllabusElement.textContent.trim()
//             : "No syllabus mapping available",
//         };
//         labs.push(lab);
//       }
//     });

//     return labs;
//   });

//   return labInfo;
// }

// // Function to scrape all lab areas and save results in separate files
// async function scrapeAllLabs() {
//   const browser = await puppeteer.launch({
//     headless: "new", // Ensures headless scraping to avoid the white screen
//     defaultViewport: null,
//   });

//   const page = await browser.newPage();

//   for (const labArea of labAreas) {
//     console.log(`Scraping ${labArea.name}...`);

//     try {
//       const labInfo = await scrapeLabInfo(page, labArea.link);

//       // Save the data for this lab area to a separate JSON file
//       const outputPath = path.join(
//         __dirname,
//         `../../public/VlabsAreas`,
//         `${labArea.name.replace(/[^a-zA-Z0-9]/g, "_")}.json`
//       );
//       fs.writeFileSync(outputPath, JSON.stringify(labInfo, null, 2), "utf-8");

//       console.log(`Scraped data for ${labArea.name} saved to ${outputPath}`);
//     } catch (error) {
//       console.error(`Error scraping ${labArea.name}:`, error);
//     }
//   }

//   await browser.close();
// }

// scrapeAllLabs()
//   .then(() => console.log("All scraping tasks completed."))
//   .catch((error) => {
//     console.error("An error occurred:", error);
//   });
const puppeteer = require("puppeteer");
const fs = require("fs");
const path = require("path");

const labAreas = [
  {
    name: "Electronics & Communications",
    link: "https://www.vlab.co.in/broad-area-electronics-and-communications",
  },
  {
    name: "Computer Science & Engineering",
    link: "https://www.vlab.co.in/broad-area-computer-science-and-engineering",
  },
  {
    name: "Electrical Engineering",
    link: "https://www.vlab.co.in/broad-area-electrical-engineering",
  },
  {
    name: "Mechanical Engineering",
    link: "https://www.vlab.co.in/broad-area-mechanical-engineering",
  },
  {
    name: "Chemical Engineering",
    link: "https://www.vlab.co.in/broad-area-chemical-engineering",
  },
  {
    name: "Biotechnology and Biomedical Engineering",
    link: "https://www.vlab.co.in/broad-area-biotechnology-and-biomedical-engineering",
  },
  {
    name: "Civil Engineering",
    link: "https://www.vlab.co.in/broad-area-civil-engineering",
  },
  {
    name: "Physical Sciences",
    link: "https://www.vlab.co.in/broad-area-physical-sciences",
  },
  {
    name: "Chemical Sciences",
    link: "https://www.vlab.co.in/broad-area-chemical-sciences",
  },
];

// Function to scrape lab information from a given URL
async function scrapeLabInfo(page, labLink) {
  await page.goto(labLink, { waitUntil: "networkidle0" });

  const labInfo = await page.evaluate(() => {
    const labs = [];
    const labElements = document.querySelectorAll(".row.row-flex.labs");

    labElements.forEach((labElement) => {
      const nameElement = labElement.querySelector(".col-md-9 h4");
      const instituteElement = labElement.querySelector(".col-md-3 h4");
      const refBooksElement = labElement.querySelector(".ref-book-detail");
      const syllabusElement = labElement.querySelector(".syll-map-detail");
      const linkElement = labElement.querySelector("a"); // Assuming the link is inside the labElement as an anchor tag

      if (nameElement && instituteElement && linkElement) {
        const lab = {
          name: nameElement.textContent.trim(),
          institute: instituteElement.textContent.trim(),
          referenceBooks: refBooksElement
            ? refBooksElement.textContent.trim()
            : "No reference books available",
          syllabusMapping: syllabusElement
            ? syllabusElement.textContent.trim()
            : "No syllabus mapping available",
          link: linkElement.href, // Extracting the href of the link
        };
        labs.push(lab);
      }
    });

    return labs;
  });

  return labInfo;
}

// Function to scrape all lab areas and save results in separate files
async function scrapeAllLabs() {
  const browser = await puppeteer.launch({
    headless: "new", // Ensures headless scraping to avoid the white screen
    defaultViewport: null,
  });

  const page = await browser.newPage();

  for (const labArea of labAreas) {
    console.log(`Scraping ${labArea.name}...`);

    try {
      const labInfo = await scrapeLabInfo(page, labArea.link);

      // Save the data for this lab area to a separate JSON file
      const outputPath = path.join(
        __dirname,
        `../../public/VlabsAreas`,
        `${labArea.name
          .replace(/&/g, "and")
          .replace(/[^a-zA-Z0-9]/g, "_")}.json`
      );
      fs.writeFileSync(outputPath, JSON.stringify(labInfo, null, 2), "utf-8");

      console.log(`Scraped data for ${labArea.name} saved to ${outputPath}`);
    } catch (error) {
      console.error(`Error scraping ${labArea.name}:`, error);
    }
  }

  await browser.close();
}

scrapeAllLabs()
  .then(() => console.log("All scraping tasks completed."))
  .catch((error) => {
    console.error("An error occurred:", error);
  });
