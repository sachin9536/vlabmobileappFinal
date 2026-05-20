<template>
    <div class="colleges-container">
      <h1 class="colleges-title">Participating Institutes</h1>
      <ul class="colleges-grid">
        <li v-for="college in filteredColleges" 
            :key="college.name" 
            tabindex="0"
            class="college-item">
          <router-link 
            :to="{ name: 'CollegeLabs', params: { collegeLink: college.name } }" 
            class="college-card">
            <div class="logo-wrapper">
              <img 
                :src="getCollegeLogo(college.name)" 
                :alt="formatCollegeName(college.name)"
                class="college-logo" />
            </div>
            <span class="college-name">{{ formatCollegeName(college.name) }}</span>
          </router-link>
        </li>
        <!-- <li class="college-item coming-soon">
          <div class="college-card">
            <div class="logo-wrapper">
              <img src="/assets/default_logo.png" class="college-logo" alt="Coming Soon" />
            </div>
            <span class="college-name">More Institutes coming soon...</span>
          </div>
        </li> -->
      </ul>
    </div>
    <Footer/>
  </template>
  
  <script>
  import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
  import Footer from "@/components/Footer.vue";
  
  const scrollPosition = ref(0);
  
  export default {
    components: { Footer },
    name: 'ParticipatingInstitutes',
    props: {
      searchQuery: String,
    },
    setup(props) {
      const colleges = ref([]);
  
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
        "COEP_TECHNOLOGICAL_UNIVERSITY_PUNE":"/logos/coe-pune-logo.png"
      };
  
      const fetchCollegeData = async () => {
        try {
          const response = await fetch('/colleges.json');
          const data = await response.json();
          colleges.value = data;
        } catch (error) {
          console.error('Error fetching college data:', error);
        }
      };
  
      const getCollegeLogo = (collegeName) => {
        return logoMapping[collegeName] || '/logos/default.png'; // Fallback to a default logo
      };
  
      const formatCollegeName = (name) => {
        return name.replace(/_/g, ' ');
      };
  
      const filteredColleges = computed(() => {
        if (!props.searchQuery) return colleges.value;
        return colleges.value.filter((college) =>
          formatCollegeName(college.name)
            .toLowerCase()
            .includes(props.searchQuery.toLowerCase())
        );
      });
  
      const saveScrollPosition = () => {
        scrollPosition.value = window.scrollY; // Save scroll position
      };
  
      const restoreScrollPosition = () => {
        window.scrollTo(0, scrollPosition.value); // Restore scroll position
      };
  
      onMounted(() => {
        fetchCollegeData();
        restoreScrollPosition(); // Restore scroll position on mount
        window.addEventListener('beforeunload', saveScrollPosition);
      });
  
      onBeforeUnmount(() => {
        window.removeEventListener('beforeunload', saveScrollPosition);
      });
  
      return {
        colleges,
        getCollegeLogo,
        formatCollegeName,
        filteredColleges,
        saveScrollPosition,
        restoreScrollPosition,
      };
    },
  };
  </script>
  
  <style scoped>
  .colleges-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem 1rem;
  }
  
  .colleges-title {
    font-size: 2.5rem;
    color: #00796b;
    margin-bottom: 2rem;
    font-weight: 600;
  }
  
  .colleges-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.5rem;
    list-style: none;
    padding: 0;
    margin: 0;
  }
  
  .college-item {
    transition: transform 0.2s ease;
  }
  
  .college-item:hover {
    transform: translateY(-5px);
  }
  
  .college-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 1.5rem;
    background: white;
    border-radius: 12px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    text-decoration: none;
    color: inherit;
    height: 100%;
    transition: box-shadow 0.3s ease;
  }
  
  .college-card:hover {
    box-shadow: 0 8px 15px rgba(0, 0, 0, 0.1);
  }
  
  .logo-wrapper {
    width: 100px;
    height: 100px;
    padding: 1rem;
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f8f9fa;
    border-radius: 50%;
  }
  
  .college-logo {
    width: 100%;
    height: 100%;
    object-fit: contain;
    transition: transform 0.3s ease;
  }
  
  .college-card:hover .college-logo {
    transform: scale(1.05);
  }
  
  .college-name {
    font-size: 1.1rem;
    font-weight: 500;
    text-align: center;
    color: #00796b;
    margin-top: auto;
  }
  
  .coming-soon {
    opacity: 0.7;
  }
  
  .coming-soon .college-card {
    background: #f8f9fa;
    border: 2px dashed #dee2e6;
    box-shadow: none;
  }
  
  /* Responsive adjustments */
  @media (max-width: 768px) {
    .colleges-title {
      font-size: 2rem;
      margin-bottom: 1.5rem;
    }
  
    .colleges-grid {
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 1rem;
    }
  
    .logo-wrapper {
      width: 80px;
      height: 80px;
    }
  
    .college-name {
      font-size: 1rem;
    }
  }
  
  @media (max-width: 480px) {
    .colleges-container {
      padding: 1rem;
    }
  
    .colleges-title {
      font-size: 1.75rem;
      margin-bottom: 1rem;
    }
  }
  </style>