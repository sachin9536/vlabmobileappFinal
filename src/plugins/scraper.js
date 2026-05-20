

// const puppeteer = require("puppeteer");
// const fs = require("fs");
// const path = require("path");

// const scrapeColleges = async () => {
//   const browser = await puppeteer.launch({
//     headless: "new",
//     defaultViewport: null,
//   });

//   const page = await browser.newPage();
//   await page.goto("https://www.vlab.co.in", {
//     waitUntil: "domcontentloaded",
//   });

//   // Scrape college names and links
//   const colleges = await page.evaluate(() => {
//     const slides = document.querySelectorAll(".slide a");
//     return Array.from(slides)
//       .map((a) => ({
//         name: a.innerText.toUpperCase().replace(/[^a-zA-Z0-9]/g, "_"),
//         link: a.href,
//       }))
//       .filter((college) => college.link.includes("participating-institute"));
//   });

//   await browser.close();

//   // Save the list of unique colleges to `colleges.json`
//   const uniqueColleges = Array.from(new Map(colleges.map((college) => [college.link, college])).values());
//   const outputPath = path.join(__dirname, "../../public", "colleges.json");
//   fs.writeFileSync(outputPath, JSON.stringify(uniqueColleges, null, 2), "utf-8");
//   console.log(`Scraped college data saved to ${outputPath}`);
//   return uniqueColleges;
// };

// // Function to scrape labs for a specific college
// const scrapeLabsForCollege = async (college) => {
//   console.log(`Scraping labs for ${college.name}...`);
//   const browser = await puppeteer.launch({
//     headless: "new",
//     defaultViewport: null,
//   });

//   const page = await browser.newPage();
//   await page.goto(college.link, { waitUntil: "domcontentloaded" });

//   // Extract lab details
//   const labs = await page.evaluate(() => {
//     const contentDivs = document.querySelectorAll(".content");
//     return Array.from(contentDivs)
//       .map((div) => {
//         const aTag = div.querySelector("h4.text-blue.inst-lab-text a");
//         return aTag ? { text: aTag.innerText, link: aTag.href } : null;
//       })
//       .filter((item) => item !== null);
//   });

//   await browser.close();
//   return labs;
// };

// // Function to scrape contact info for a specific college
// const scrapeContactInfoForCollege = async (college) => {
//   console.log(`Scraping contact info for ${college.name}...`);
//   const browser = await puppeteer.launch({
//     headless: "new",
//     defaultViewport: null,
//   });

//   const page = await browser.newPage();
//   await page.goto(college.link, { waitUntil: "domcontentloaded" });

//   // Extract contact info details
//   const contactInfo = await page.evaluate(() => {
//     const contactDiv = document.querySelector("#rightColm .content");
//     if (contactDiv) {
//       const paragraphs = Array.from(contactDiv.querySelectorAll("p"));
//       return {
//         contactPerson: paragraphs[0]?.innerText || "",
//         position: paragraphs[2]?.innerText || "",
//         institution: paragraphs[3]?.innerText || "",
//         phone: paragraphs[4]?.innerText || "",
//         email: paragraphs[5]?.innerText || "",
//       };
//     }
//     return null;
//   });

//   await browser.close();
//   return contactInfo;
// };

// // Main function to scrape all data
// const scrapeAll = async () => {
//   const colleges = await scrapeColleges();
//   console.log(`Found ${colleges.length} colleges.`);

//   for (const college of colleges) {
//     const labs = await scrapeLabsForCollege(college);
//     const contactInfo = await scrapeContactInfoForCollege(college);

//     const output = {
//       labs,
//       contactInfo,
//     };

//     // Save the data for each college to a JSON file
//     const outputPath = path.join(
//       __dirname,
//       "../../public",
//       `labs_${college.name}.json`
//     );
//     fs.writeFileSync(outputPath, JSON.stringify(output, null, 2), "utf-8");
//     console.log(`Data for ${college.name} saved to ${outputPath}`);
//   }

//   // Update the status of scraping
//   const statusPath = path.join(__dirname, "../../public", "scraping_status.json");
//   fs.writeFileSync(statusPath, JSON.stringify({ status: "done" }), "utf-8");

//   console.log("Scraping done for all colleges.");
// };

// scrapeAll().then(() => console.log("All scraping tasks completed."));
const puppeteer = require("puppeteer");
const fs = require("fs");
const path = require("path");

const scrapeColleges = async () => {
  const browser = await puppeteer.launch({
    headless: "new",
    defaultViewport: null,
  });

  const page = await browser.newPage();
  await page.goto("https://www.vlab.co.in", {
    waitUntil: "domcontentloaded",
  });

  // Scrape college names and links
  const colleges = await page.evaluate(() => {
    const slides = document.querySelectorAll(".slide a");
    return Array.from(slides)
      .map((a) => ({
        name: a.innerText.toUpperCase().replace(/[^a-zA-Z0-9]/g, "_"),
        link: a.href,
      }))
      .filter((college) => college.link.includes("participating-institute"));
  });

  await browser.close();

  // Save the list of unique colleges to `colleges.json`
  const uniqueColleges = Array.from(new Map(colleges.map((college) => [college.link, college])).values());
  const outputPath = path.join(__dirname, "../../public", "colleges.json");
  fs.writeFileSync(outputPath, JSON.stringify(uniqueColleges, null, 2), "utf-8");
  console.log(`Scraped college data saved to ${outputPath}`);
  return uniqueColleges;
};

// Function to scrape labs for a specific college
const scrapeLabsForCollege = async (college) => {
  console.log(`Scraping labs for ${college.name}...`);
  const browser = await puppeteer.launch({
    headless: "new",
    defaultViewport: null,
  });

  const page = await browser.newPage();
  await page.goto(college.link, { waitUntil: "domcontentloaded" });

  // Extract lab details
  const labs = await page.evaluate(() => {
    const contentDivs = document.querySelectorAll(".content");
    return Array.from(contentDivs)
      .map((div) => {
        const aTag = div.querySelector("h4.text-blue.inst-lab-text a");
        return aTag ? { text: aTag.innerText, link: aTag.href } : null;
      })
      .filter((item) => item !== null);
  });

  await browser.close();
  return labs;
};

// Function to scrape contact info for a specific college
const scrapeContactInfoForCollege = async (college) => {
  console.log(`Scraping contact info for ${college.name}...`);
  const browser = await puppeteer.launch({
    headless: "new",
    defaultViewport: null,
  });

  const page = await browser.newPage();
  await page.goto(college.link, { waitUntil: "domcontentloaded" });

  // Extract contact info details
  const contactInfo = await page.evaluate(() => {
    const contactDiv = document.querySelector("#rightColm .content");
    if (contactDiv) {
      const paragraphs = Array.from(contactDiv.querySelectorAll("p"));
      return {
        contactPerson: paragraphs[0]?.innerText || "",
        position: paragraphs[2]?.innerText || "",
        institution: paragraphs[3]?.innerText || "",
        phone: paragraphs[4]?.innerText || "",
        email: paragraphs[5]?.innerText || "",
      };
    }
    return null;
  });

  await browser.close();
  return contactInfo;
};

// Main function to scrape all data
const scrapeAll = async () => {
  const colleges = await scrapeColleges();
  console.log(`Found ${colleges.length} colleges.`);

  // Array to store all labs
  const allLabs = [];

  for (const college of colleges) {
    const labs = await scrapeLabsForCollege(college);
    const contactInfo = await scrapeContactInfoForCollege(college);

    // Save individual college data to a JSON file
    const output = {
      labs,
      contactInfo,
    };
    const outputPath = path.join(
      __dirname,
      "../../public",
      `labs_${college.name}.json`
    );
    fs.writeFileSync(outputPath, JSON.stringify(output, null, 2), "utf-8");
    console.log(`Data for ${college.name} saved to ${outputPath}`);

    // Add labs to the combined array
    labs.forEach((lab) => {
      allLabs.push({
        collegeName: college.name,
        collegeLink: college.link,
        labName: lab.text,
        labLink: lab.link,
      });
    });
  }

  // Save all labs to a single JSON file
  const allLabsPath = path.join(__dirname, "../../public", "all_labs.json");
  fs.writeFileSync(allLabsPath, JSON.stringify(allLabs, null, 2), "utf-8");
  console.log(`All labs data saved to ${allLabsPath}`);

  // Update the status of scraping
  const statusPath = path.join(__dirname, "../../public", "scraping_status.json");
  fs.writeFileSync(statusPath, JSON.stringify({ status: "done" }), "utf-8");

  console.log("Scraping done for all colleges.");
};

scrapeAll().then(() => console.log("All scraping tasks completed."));