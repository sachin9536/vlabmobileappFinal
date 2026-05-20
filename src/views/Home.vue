<!-- 
<template>
  <header class="hero">
    <div class="hero-content">
      <h1>Welcome to <br> the Virtual Labs</h1>
      <p>An Initiative of the Ministry of Education under the National Mission on Education through ICT</p>
      <img src="/assets/VLabs_Banner.png" alt="Virtual Labs Banner" class="hero-image" />
    </div>
  </header>

  <div class="content-container">
    <HeroCarousel />
    <ObjectivesPhilosophy />
    <VirtualLabAreas />

    <div class="colleges-container">
      <h1 class="colleges-title">Participating Institutes</h1>
      <ul class="colleges-list">
        <li v-for="college in filteredColleges" :key="college.name" class="college-item">
          <router-link :to="{ name: 'CollegeLabs', params: { collegeLink: college.name } }" class="college-link">
            <img :src="getCollegeLogo(college.name)" alt="Logo" class="college-logo" />
            {{ formatCollegeName(college.name) }}
          </router-link>
        </li>
      </ul>
    </div>
    
    <AnnouncementAndTestimonials />
    <UsageInfo />
    <Footer />
  </div>
</template>  -->

<template>
  <header class="hero">
    <div class="hero-content">
      <h1>Welcome to <br> the Virtual Labs</h1>
      <p>An Initiative of the Ministry of Education under the National Mission on Education through ICT</p>
      <img src="/assets/VLabs_Banner.png" alt="Virtual Labs Banner" class="hero-image" />
    </div>
  </header>

  <div class="content-container">
    <!-- Enhanced Search Bar -->
    <div class="search-container">
      <div class="search-wrapper">
        <input
          type="text"
          v-model="labSearchQuery"
          placeholder="Search labs by name or institute..."
          class="search-bar"
          @input="handleSearchInput"
        />
        <div v-if="labSearchQuery" class="clear-search" @click="labSearchQuery = ''">
          ×
        </div>
      </div>

      <!-- Search Suggestions -->
      <div v-if="filteredLabs.length > 0" class="suggestions-container">
        <div 
          v-for="lab in filteredLabs" 
          :key="lab.labLink" 
          class="suggestion-item"
        >
          <router-link 
            :to="{
              name: 'SearchResult',
              params: { 
                labName: encodeURIComponent(lab.labName),
                instituteName: encodeURIComponent(lab.collegeName),
                labLink: encodeURIComponent(lab.labLink)
              }
            }" 
            class="suggestion-link"
          >
            <div class="suggestion-content">
              <span class="lab-name">{{ lab.labName }}</span>
              <span class="institute-name">
                {{ formatCollegeName(lab.collegeName) }}
              </span>
            </div>
          </router-link>
        </div>
      </div>
    </div>

    <HeroCarousel />
    <ObjectivesPhilosophy />
    <VirtualLabAreas />

    <div class="colleges-container">
      <h1 class="colleges-title">Participating Institutes</h1>
      <ul class="colleges-list">
        <li v-for="college in filteredColleges" :key="college.name" class="college-item">
          <router-link :to="{ name: 'CollegeLabs', params: { collegeLink: college.name } }" class="college-link">
            <img :src="getCollegeLogo(college.name)" alt="Logo" class="college-logo" />
            {{ formatCollegeName(college.name) }}
          </router-link>
        </li>
      </ul>
    </div>

    <AnnouncementAndTestimonials />
    <UsageInfo />
    <Footer/>
  </div>
</template>

<!-- <script>
import { ref, computed, onMounted } from "vue";
import HeroCarousel from "@/components/HeroCarousel.vue";
import Footer from "@/components/Footer.vue";
import ObjectivesPhilosophy from "@/components/ObjectivesPhilosophy.vue"
import VirtualLabAreas from "@/components/VirtualLabAreas.vue"
import AnnouncementAndTestimonials from "@/components/AnnouncementAndTestimonials.vue"
import UsageInfo from "@/components/UsageInfo.vue";
export default {
  name: "Home",
  components: { HeroCarousel, Footer , ObjectivesPhilosophy ,VirtualLabAreas ,AnnouncementAndTestimonials ,UsageInfo},
  setup() {
    const colleges = ref([]);
    const searchQuery = ref("");

    const logoMapping = {
      "IIT_DELHI": "/logos/iit-delhi.png",
      "IIT_BOMBAY": "/logos/iit-bombay.png",
      "IIT_KANPUR": "/logos/iit-kanpur.png",
      "IIT_KHARAGPUR": "/logos/iit-kharagpur.png",
      "IIT_GUWAHATI": "/logos/iit-guwahati.png",
      "IIIT_HYDERABAD": "/logos/iiit-hyderabad.png",
      "IIT_ROORKEE": "/logos/iit-roorkee.jpg",
      "AMRITA_VISHWA_VIDYAPEETHAM":"/logos/amrita-vishwa-vidyapeetham.png",
      "DAYALBAGH_EDUCATIONAL_INSTITUTE":"/logos/dayabagh-university.jpg",
      "NITK_SURATHKAL":"/logos/nit-surathkal.png",
      "COEP_TECHNOLOGICAL_UNIVERSITY_PUNE":"/logos/coe-pune-logo.png"
    };

    const fetchCollegeData = async () => {
      try {
        const response = await fetch("/colleges.json");
        const data = await response.json();
        colleges.value = data;
      } catch (error) {
        console.error("Error fetching college data:", error);
      }
    };

    const getCollegeLogo = (collegeName) => {
      return logoMapping[collegeName] || "/logos/default.png"; // Fallback to a default logo
    };

    const formatCollegeName = (name) => {
      return name.replace(/_/g, " ");
    };

    const filteredColleges = computed(() => {
      if (!searchQuery.value) return colleges.value;
      return colleges.value.filter(college =>
        formatCollegeName(college.name).toLowerCase().includes(searchQuery.value.toLowerCase())
      );
    });

    const handleSearch = () => {
      console.log("Search query:", searchQuery.value);
    };

    onMounted(() => {
      fetchCollegeData();
    });

    return { colleges, searchQuery, handleSearch, formatCollegeName, getCollegeLogo, filteredColleges };
  },
};
</script> -->
<script>
import { watch } from 'vue';
import { ref, computed, onMounted } from "vue";
import HeroCarousel from "@/components/HeroCarousel.vue";
import Footer from "@/components/Footer.vue";
import ObjectivesPhilosophy from "@/components/ObjectivesPhilosophy.vue";
import VirtualLabAreas from "@/components/VirtualLabAreas.vue";
import AnnouncementAndTestimonials from "@/components/AnnouncementAndTestimonials.vue";
import UsageInfo from "@/components/UsageInfo.vue";

export default {
  name: "Home",
  components: {
    HeroCarousel,
    Footer,
    ObjectivesPhilosophy,
    VirtualLabAreas,
    AnnouncementAndTestimonials,
    UsageInfo,
  },
  setup() {
    const colleges = ref([]);
    const allLabs = ref([]);
    const searchQuery = ref("");
    const labSearchQuery = ref("");

    const logoMapping = {
      "IIT_DELHI": "/logos/iit-delhi.png",
      "IIT_BOMBAY": "/logos/iit-bombay.png",
      "IIT_KANPUR": "/logos/iit-kanpur.png",
      "IIT_KHARAGPUR": "/logos/iit-kharagpur.png",
      "IIT_GUWAHATI": "/logos/iit-guwahati.png",
      "IIIT_HYDERABAD": "/logos/iiit-hyderabad.png",
      "IIT_ROORKEE": "/logos/iit-roorkee.jpg",
      "AMRITA_VISHWA_VIDYAPEETHAM": "/logos/amrita-vishwa-vidyapeetham.png",
      "DAYALBAGH_EDUCATIONAL_INSTITUTE": "/logos/dayabagh-university.jpg",
      "NITK_SURATHKAL": "/logos/nit-surathkal.png",
      "COEP_TECHNOLOGICAL_UNIVERSITY_PUNE": "/logos/coe-pune-logo.png",
    };

    // Fetch college data
    const fetchCollegeData = async () => {
      try {
        const response = await fetch("/colleges.json");
        const data = await response.json();
        colleges.value = data;
      } catch (error) {
        console.error("Error fetching college data:", error);
      }
    };

    // Fetch all labs data
    const fetchAllLabs = async () => {
      try {
        const response = await fetch("/all_labs.json");
        const data = await response.json();
        allLabs.value = data;
      } catch (error) {
        console.error("Error fetching labs data:", error);
      }
    };

    // Get college logo
    const getCollegeLogo = (collegeName) => {
      return logoMapping[collegeName] || "/logos/default.png"; // Fallback to a default logo
    };

    // Format college name (replace underscores with spaces)
    const formatCollegeName = (name) => {
      return name.replace(/_/g, " ");
    };

    // Filter colleges based on search query
    const filteredColleges = computed(() => {
      if (!searchQuery.value) return colleges.value;
      return colleges.value.filter((college) =>
        formatCollegeName(college.name).toLowerCase().includes(searchQuery.value.toLowerCase())
      );
    });

    // Filter labs based on search query

    const filteredLabs = computed(() => {
      if (!labSearchQuery.value.trim()) return [];
      const query = labSearchQuery.value.toLowerCase().trim();
      return allLabs.value.filter(lab => {
        return lab.labName.toLowerCase().includes(query) || 
               lab.collegeName.toLowerCase().replace(/_/g, ' ').includes(query);
      });
    });
    watch(filteredLabs, (newVal) => {
      console.log('Filtered Labs:', newVal);
    });
    // Fetch data when the component mounts
    onMounted(() => {
      fetchCollegeData();
      fetchAllLabs();
    });

    return {
      colleges,
      allLabs,
      searchQuery,
      labSearchQuery,
      formatCollegeName,
      getCollegeLogo,
      filteredColleges,
      filteredLabs,
    };
  },
};
</script>

<style scoped>
.search-container {
  margin: 20px 0;
  text-align: center;
}

.search-bar {
  width: 100%;
  max-width: 500px;
  padding: 10px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 5px;
  outline: none;
}

.labs-container {
  margin: 20px 0;
}

.labs-title {
  font-size: 24px;
  margin-bottom: 10px;
}

.labs-list {
  list-style: none;
  padding: 0;
}

.lab-item {
  margin: 10px 0;
}

.lab-link {
  text-decoration: none;
  color: #2c3e50;
  font-size: 18px;
}

.lab-link:hover {
  text-decoration: underline;
}

.search-section {
  margin: 20px 0;
  text-align: center;
}

.search-input {
  width: 100%;
  max-width: 500px;
  padding: 10px;
  margin-bottom: 10px;
}

.search-results {
  list-style: none;
  padding: 0;
}

.search-item {
  margin: 5px 0;
}

.search-link {
  color: blue;
  text-decoration: none;
}


.search-bar-container {
  margin: 20px;
  position: relative;
}

.search-bar {
  width: 100%;
  padding: 10px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.search-suggestions {
  position: absolute;
  background: white;
  border: 1px solid #ccc;
  list-style: none;
  padding: 0;
  margin: 0;
  width: 100%;
  max-height: 200px;
  overflow-y: auto;
  z-index: 1000;
}

.suggestion-item {
  padding: 10px;
  cursor: pointer;
  border-bottom: 1px solid #eee;
}

.suggestion-item:hover {
  background-color: #f0f0f0;
}

.contact-info {
  margin: 20px 0;
  padding: 10px;
  border: 1px solid #ccc;
  background-color: #f9f9f9;
  border-radius: 4px;
}

/* Search Container */
.search-container {
  position: relative;
  margin: 2rem auto;
  max-width: 800px;
  padding: 0 1rem;
}

.search-wrapper {
  position: relative;
}

.search-bar {
  width: 100%;
  padding: 1rem;
  font-size: 1.1rem;
  border: 2px solid #42b983;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.search-bar:focus {
  outline: none;
  box-shadow: 0 0 8px rgba(66, 185, 131, 0.3);
}

.clear-search {
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  font-size: 1.5rem;
  color: #666;
}

/* Suggestions */
.suggestions-container {
  position: absolute;
  width: 100%;
  max-height: 400px;
  overflow-y: auto;
  background: white;
  border: 1px solid #eee;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  z-index: 10;
  margin-top: 0.5rem;
}

.suggestion-item {
  border-bottom: 1px solid #eee;
  transition: background 0.2s;
}

.suggestion-item:last-child {
  border-bottom: none;
}

.suggestion-link {
  display: block;
  padding: 1rem;
  text-decoration: none;
  color: #333;
}

.suggestion-content {
  display: flex;
  flex-direction: column;
}

.lab-name {
  font-weight: 500;
  font-size: 1rem;
  margin-bottom: 0.25rem;
}

.institute-name {
  font-size: 0.9rem;
  color: #666;
}

.suggestion-item:hover {
  background: #f8f8f8;
}

/* Existing labs-container can be removed */
/* Base imports and resets */
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Enhanced Hero Section */
.hero {
  position: relative;
  min-height: 85vh;
  padding: 4rem 2rem;
  background: linear-gradient(135deg, #f8faff 0%, #e8f0fe 100%);
  overflow: hidden;
}

/* Decorative background elements */
.hero::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at 70% 30%, rgba(30, 38, 109, 0.05) 0%, transparent 70%);
  z-index: 1;
}

.hero::after {
  content: '';
  position: absolute;
  top: -50%;
  right: -50%;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at center, rgba(0, 121, 107, 0.03) 0%, transparent 70%);
  transform: rotate(45deg);
  z-index: 1;
}

.hero-content {
  position: relative;
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
  z-index: 2;
  padding: 2rem;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  box-shadow: 
    0 20px 40px rgba(0, 0, 0, 0.05),
    0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.hero-content h1 {
  font-family: 'Poppins', sans-serif;
  font-size: 3.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, #1E266D 0%, #00796b 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  line-height: 1.2;
  margin-bottom: 1.5rem;
  position: relative;
  animation: fadeInUp 0.8s ease-out;
}

.hero-content h1 br {
  display: block;
}

.hero-content p {
  font-family: 'Inter', sans-serif;
  font-size: 1.25rem;
  color: #455880;
  max-width: 800px;
  margin: 0 auto 2.5rem;
  line-height: 1.8;
  animation: fadeInUp 0.8s ease-out 0.2s backwards;
}

.hero-image {
  width: 100%;
  max-width: 900px;
  height: auto;
  border-radius: 16px;
  box-shadow: 
    0 25px 50px -12px rgba(0, 0, 0, 0.15),
    0 0 0 1px rgba(0, 0, 0, 0.05);
  transition: all 0.5s ease;
  transform: perspective(1000px) rotateX(2deg);
  margin: 2rem auto 0;
  animation: fadeInUp 0.8s ease-out 0.4s backwards;
}

.hero-image:hover {
  transform: perspective(1000px) rotateX(0deg) translateY(-10px);
  box-shadow: 
    0 30px 60px -15px rgba(0, 0, 0, 0.2),
    0 0 0 1px rgba(0, 0, 0, 0.05);
}

/* Animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Floating animation for the hero content */
@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

/* Responsive styles for hero section */
@media (max-width: 1024px) {
  .hero {
    min-height: 75vh;
  }

  .hero-content h1 {
    font-size: 3rem;
  }

  .hero-content p {
    font-size: 1.15rem;
    margin-bottom: 2rem;
  }
}

@media (max-width: 768px) {
  .hero {
    min-height: auto;
    padding: 3rem 1.5rem;
  }

  .hero-content {
    padding: 1.5rem;
  }

  .hero-content h1 {
    font-size: 2.5rem;
  }

  .hero-content p {
    font-size: 1.1rem;
    margin-bottom: 1.5rem;
  }

  .hero-image {
    max-width: 100%;
    transform: none;
  }

  .hero-image:hover {
    transform: translateY(-5px);
  }
}

@media (max-width: 480px) {
  .hero {
    padding: 2rem 1rem;
  }

  .hero-content {
    padding: 1rem;
  }

  .hero-content h1 {
    font-size: 2rem;
  }

  .hero-content p {
    font-size: 1rem;
    line-height: 1.6;
  }
}

/* Rest of your existing styles remain the same */
/* Content Container styles */
.content-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
}

/* Keeping the rest of your existing styles... */

.colleges-title {
  font-family: 'Poppins', sans-serif;
  font-size: 2rem;
  color: #00796b;
  text-align: center;
  margin-bottom: 2.5rem;
  position: relative;
}

.colleges-title::after {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 3px;
  background-color: #00796b;
  border-radius: 2px;
}

.colleges-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1.5rem;
  padding: 1rem;
  list-style: none;
  background-color: #E4EBF8;
}

.college-item {
  background-color: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  padding: 1.5rem;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.college-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  border-color: #00796b;
}

.college-link {
  text-decoration: none;
  color: #2c3e50;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  width: 100%;
}

.college-logo {
  width: 80px;
  height: 80px;
  object-fit: contain;
  margin-bottom: 0.5rem;
  transition: transform 0.3s ease;
}

.college-link:hover .college-logo {
  transform: scale(1.05);
}

.college-link {
  font-family: 'Inter', sans-serif;
  font-size: 0.95rem;
  font-weight: 500;
  color: #2c3e50;
}

.more-institutes {
  grid-column: 1 / -1;
  text-align: center;
  padding: 1.5rem;
  background-color: #f8faff;
  border-radius: 10px;
  color: #666;
  font-family: 'Inter', sans-serif;
  font-style: italic;
}
.colleges-container{
  background-color:#E4EDF8 ;
  border-radius: 10px;
}
/* Responsive Design */
@media (max-width: 1024px) {
  .colleges-list {
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  }
}

@media (max-width: 768px) {
  .hero {
    padding: 2rem 1.5rem;
  }

  .hero-content h1 {
    font-size: 2.25rem;
  }

  .hero-content p {
    font-size: 1rem;
  }

  .colleges-title {
    font-size: 1.75rem;
  }

  .colleges-list {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 1rem;
  }
}

@media (max-width: 480px) {
  .hero-content h1 {
    font-size: 1.75rem;
  }

  .colleges-container {
    padding: 1rem;
  }

  .colleges-list {
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  }

  .college-item {
    padding: 1rem;
  }

  .college-logo {
    width: 60px;
    height: 60px;
  }
}
</style>
