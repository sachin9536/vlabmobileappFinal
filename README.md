# VLabs Mobile App

A cross-platform mobile application for accessing Virtual Labs from Indian educational institutions. Built with Vue 3, Vuetify, and Capacitor.

## About

The VLabs Mobile App provides students with easy access to virtual laboratory experiments from 11+ participating institutions including IITs, NITs, and IIIT Hyderabad. The app features:

- Browse labs by college or subject area
- Real-time search across all labs
- Embedded iframe viewer for running experiments
- Responsive mobile-first design
- Android and iOS support via Capacitor

---

##  Documentation

Comprehensive guides are available in the [`docs/`](./docs) folder:

### Getting Started
- **[Project Setup Guide](./docs/Project%20Setup%20to%20Create%20Apps%20for%20Android%20and%20ios.pdf)** — Complete setup instructions for web, Android, and iOS development

### Release & Publishing
- **[Android Release Guide](./docs/Virtual%20Labs%20–%20Android%20Release%20&%20Play%20Store%20Publishing%20Guide%20(Full%20Detailed%20Version).pdf)** — Step-by-step guide for building and publishing to Google Play Store
- **[iOS Release Guide](./docs/Virtual%20Labs%20–%20iOS%20Release%20&%20App%20Store%20Publishing%20Guide.pdf)** — Complete guide for building and publishing to Apple App Store

### Technical Documentation
- **[Project Documentation](./docs/Documentation.md)** — Architecture, component structure, routing, and data flow
- **[VLab Mobile App - Comprehensive Documentation](./docs/VLab%20Mobile%20App%20-%20Comprehensive%20Documentation.docx)** — Detailed project overview
- **[Scraping & Data Documentation](./docs/Current%20State%20of%20Vlabs%20Apps%20code%20with%20regards%20to%20the%20Scrapping%20and%20data.docx)** — Web scraping implementation details

---

##  Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

### Lint and Fix Files
```bash
npm run lint
```

---

##  Mobile Development

### Android
See the **[Project Setup Guide](./docs/Project%20Setup%20to%20Create%20Apps%20for%20Android%20and%20ios.pdf)** for detailed instructions.

**Quick commands:**
```bash
npx cap add android
npx cap sync android
npx cap open android
```

### iOS
See the **[Project Setup Guide](./docs/Project%20Setup%20to%20Create%20Apps%20for%20Android%20and%20ios.pdf)** for detailed instructions.

**Quick commands:**
```bash
npx cap add ios
npx cap sync ios
npx cap open ios
```

---

##  Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Vue 3 (Composition API) |
| UI Framework | Vuetify 3 + Bootstrap 5 |
| Build Tool | Vite 3 |
| Mobile | Capacitor 6 |
| Routing | Vue Router 4 |
| State | Vuex 4 (minimal) |
| Data Scraping | Puppeteer |

---

## Project Structure

```
vlabmobileapp/
├── src/
│   ├── components/      # Reusable UI components
│   ├── views/           # Page-level components
│   ├── layouts/         # App layout structure
│   ├── router/          # Route definitions
│   ├── plugins/         # Vuetify, scraper, etc.
│   ├── store.js         # Global state
│   └── App.vue          # Root component
├── public/              # Static assets & JSON data
├── android/             # Android native project
├── ios/                 # iOS native project
├── docs/                # Documentation
└── dist/                # Production build output
```

---

##  Data Scraping

The app uses Puppeteer to scrape lab data from vlab.co.in. To regenerate data:

```bash
npm run scrape
```

This generates JSON files in `public/`:
- `colleges.json` — List of participating institutions
- `labs_[COLLEGE].json` — Labs for each college
- `all_labs.json` — Aggregated lab data for search
- `VlabsAreas/*.json` — Labs by subject area

For implementation details, see **[Scraping & Data Documentation](./docs/Current%20State%20of%20Vlabs%20Apps%20code%20with%20regards%20to%20the%20Scrapping%20and%20data.docx)**.

---

## 📦 Publishing

### Google Play Store
Follow the **[Android Release Guide](./docs/Virtual%20Labs%20–%20Android%20Release%20&%20Play%20Store%20Publishing%20Guide%20(Full%20Detailed%20Version).pdf)** for:
- Building release AAB
- App signing setup
- Play Console configuration
- Store listing requirements

### Apple App Store
Follow the **[iOS Release Guide](./docs/Virtual%20Labs%20–%20iOS%20Release%20&%20App%20Store%20Publishing%20Guide.pdf)** for:
- Building release archive
- App Store Connect setup
- TestFlight distribution
- App Store submission

---

##  Contributing

This project is maintained for the Virtual Labs initiative by the Ministry of Education, India.

---

## 📄 License

This project is part of the Virtual Labs initiative under the National Mission on Education through ICT (NMEICT).

---

## 🔗 Useful Links

- [Virtual Labs Official Website](https://www.vlab.co.in/)
- [Vite Documentation](https://vitejs.dev/)
- [Vue 3 Documentation](https://vuejs.org/)
- [Vuetify Documentation](https://vuetifyjs.com/)
- [Capacitor Documentation](https://capacitorjs.com/)

---

##  Support

For technical documentation and setup help, refer to the guides in the [`docs/`](./docs) folder.
