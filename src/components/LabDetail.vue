<template>
  <div class="lab-detail-container">
    <h2>Lab Details</h2>
    <div v-if="labs.length">
      <div v-for="lab in labs" :key="lab.name" class="lab-item">
        <h3>{{ lab.name }}</h3>
        <p><strong>Institute:</strong> {{ lab.institute }}</p>

        <!-- Reference Books Section -->
        <p>
          <strong>Reference Books:</strong>
          <button @click="toggleDropdown('refBooks', lab.name)" class="dropdown-btn">
            {{ isDropdownOpen('refBooks', lab.name) ? 'Hide' : 'Show' }}
          </button>
        </p>
        <div v-if="isDropdownOpen('refBooks', lab.name)" class="dropdown-content">
          <p>{{ lab.referenceBooks }}</p>
        </div>

        <!-- Syllabus Mapping Section -->
        <p>
          <strong>Syllabus Mapping:</strong>
          <button @click="toggleDropdown('syllabus', lab.name)" class="dropdown-btn">
            {{ isDropdownOpen('syllabus', lab.name) ? 'Hide' : 'Show' }}
          </button>
        </p>
        <div v-if="isDropdownOpen('syllabus', lab.name)" class="dropdown-content">
          <p>{{ lab.syllabusMapping }}</p>
        </div>

        <!-- Visit Lab Link -->
        <a @click.prevent="openLab(lab.link)" href="#" class="btn">Visit Lab</a>
      </div>
    </div>
    <div v-else>
      <p>No lab details available.</p>
    </div>
    
    <!-- Announcements Section -->
    <div class="announcements">
      <h3>Announcements</h3>
      <div class="announcement-scroll" ref="announcementScroll">
        <div class="announcement-content">
          <div v-for="(announcement, index) in displayAnnouncements" :key="index" class="announcement-item">
            <p>{{ announcement.text }}</p>
            <a :href="announcement.link" target="_blank" class="announcement-link">Read more</a>
          </div>
        </div>
      </div>
    </div>

    <!-- Back to Home Button -->
    <button class="back-home-button" @click="goHome">
      Back to Home
    </button>

    <!-- Dialog for iframe -->
    <div v-if="isDialogVisible" class="dialog-backdrop">
      <div class="dialog">
        <div v-if="!iframeLoaded" ref="spinner" class="spinner">
          <img src="/assets/FadingLine.gif" alt="Loading..." />
        </div>
        <iframe
          :src="currentLabLink"
          frameborder="0"
          name="iframe"
          title="iframe"
          id="labIframe"
          class="iframe-content"
          @load="onIframeLoad"
        ></iframe>
        <button @click="closeLab" class="close-button">
          <h6>Close Lab</h6>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, onUnmounted, computed, watch } from "vue";
import { useRouter } from 'vue-router';
import { store } from '@/store';

export default {
  props: {
    labName: {
      type: String,
      required: true,
    },
  },
  setup(props, { emit }) {
    const labs = ref([]);
    const dropdownState = ref({});
    const isDialogVisible = ref(false);
    const currentLabLink = ref('');
    const iframeLoaded = ref(false);
    const router = useRouter();

    const announcements = [
      {
        text: "Various projects/ICT initiatives of the Ministry of Education are available on the link given here. Please click here for more details.",
        link: "https://example.com/ministry-projects"
      },
      {
        text: "Please click here to see the tutorial for using the Flash-based Labs through Virtual Box.",
        link: "https://example.com/flash-labs-tutorial"
      },
      {
        text: "To enroll as the Nodal Center, kindly submit the Expression of Interest (EOI)_2024",
        link: "https://example.com/nodal-center-enrollment"
      }
    ];

    const displayAnnouncements = computed(() => [...announcements, ...announcements]);

    const goHome = () => {
      router.push({ name: 'Home' });
    };

    const fetchLabData = async () => {
      const fileName = props.labName.replace(/ /g, "_");
      const response = await fetch(`/VlabsAreas/${fileName}.json`);
      if (!response.ok) {
        throw new Error("Failed to fetch lab data");
      }
      labs.value = await response.json();
    };

    const toggleDropdown = (type, labName) => {
      if (!dropdownState.value[labName]) {
        dropdownState.value[labName] = { refBooks: false, syllabus: false };
      }
      dropdownState.value[labName][type] = !dropdownState.value[labName][type];
    };

    const isDropdownOpen = (type, labName) => {
      return dropdownState.value[labName] && dropdownState.value[labName][type];
    };

    const openLab = (link) => {
      currentLabLink.value = link;
      isDialogVisible.value = true;
      iframeLoaded.value = false;
      store.isIframeOpen = true;
      emit('toggle-navbar', false);
    };

    const closeLab = () => {
      isDialogVisible.value = false;
      currentLabLink.value = '';
      store.isIframeOpen = false;
      emit('toggle-navbar', true);
    };

    // React to global back handler closing iframes via store.isIframeOpen
    watch(
      () => store.isIframeOpen,
      (open) => {
        if (!open && isDialogVisible.value) {
          closeLab();
        }
      }
    );

    const onIframeLoad = () => {
      const iframe = document.getElementById("labIframe");
      iframe.style.opacity = "100%";
      if (document.querySelector('.spinner')) {
        document.querySelector('.spinner').style.display = 'none';
      }
      iframeLoaded.value = true;
    };

    onMounted(() => {
      fetchLabData().catch((error) => console.error(error));
    });

    onUnmounted(() => {
      // No local backButton listeners to clean up
    });

    return {
      labs,
      isDialogVisible,
      currentLabLink,
      iframeLoaded,
      toggleDropdown,
      isDropdownOpen,
      openLab,
      closeLab,
      onIframeLoad,
      displayAnnouncements,
      goHome,
    };
  },
};
</script>


<style scoped>
.lab-detail-container {
  max-width: 100%;
  margin: 10px auto;
  padding: 15px;
  background-color: #f8f9fa;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
}

/* Dropdown Styles */
.dropdown-btn {
  background-color: #3498db;
  color: white;
  border: none;
  cursor: pointer;
  padding: 5px 10px;
  margin-left: 10px;
  border-radius: 4px;
}

.dropdown-content {
  background-color: #f9f9f9;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  margin-top: 10px;
  transition: all 0.3s ease;
}

.dropdown-content p {
  margin: 0;
  color: #34495e;
}

/* Button Styles */
.btn {
  display: inline-block;
  background-color: #3498db;
  color: #ffffff;
  text-decoration: none;
  padding: 10px 20px;
  border-radius: 5px;
  transition: background-color 0.3s ease;
  font-weight: 600;
  margin-top: 10px;
}

.btn:hover {
  background-color: #2980b9;
}

/* Lab Item Hover Effect */
.lab-item:hover {
  transform: translateY(-3px);
}

h3 {
  color: #3498db;
  font-size: 1.4rem;
  margin: 0 0 15px 0;
}

p {
  color: #34495e;
  line-height: 1.6;
  margin-bottom: 10px;
}

strong {
  color: #2c3e50;
  font-weight: 600;
}
.dialog-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.dialog {
  width: 100%;
  height: 100%;
  background: #fff;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden;
}

.spinner {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  position: absolute;
  background: rgba(255, 255, 255, 0.8);
}

.iframe-content {
  width: 100%;
  height: 100%;
  border: none;
  opacity: 0;
  transition: opacity 0.5s ease;
  
}

.close-button {
  background-color: #00796b;
  color: white;
  border: none;
  cursor: pointer;
  padding: 10px 20px;
  font-size: 1rem;
  margin-top: 10px;
  background: linear-gradient(135deg, #00BFA5, #00897B);
  box-shadow: rgba(251, 63, 63, 0.2) 0px 40px 29px 0px;
  will-change: transform;
  transition: all 0.3s;
  border-bottom: 2px solid rgb(252, 146, 70);
  bottom:2px;
}
.close-button:active {
  transform: perspective(170px) rotateX(36deg) translateY(5px);
}
/* Announcements styling */
.announcements {
  margin-top: 30px;
  background-color: #f1f8ff;
  border-radius: 8px;
  padding: 15px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.announcements h3 {
  color: #2c3e50;
  margin-bottom: 10px;
}

.announcement-scroll {
  height: 120px;
  overflow-y: scroll;
  scrollbar-width: thin;
  scrollbar-color: #3498db #f1f8ff;
}

.announcement-scroll::-webkit-scrollbar {
  width: 8px;
}

.announcement-scroll::-webkit-scrollbar-track {
  background: #f1f8ff;
}

.announcement-scroll::-webkit-scrollbar-thumb {
  background-color: #3498db;
  border-radius: 4px;
  border: 2px solid #f1f8ff;
}

.announcement-content {
  padding-right: 10px;
}

.announcement-item {
  margin-bottom: 15px;
  padding-bottom: 15px;
  border-bottom: 1px solid #e1e8ed;
}

.announcement-item:last-child {
  border-bottom: none;
}

.announcement-item p {
  margin-bottom: 5px;
}

.announcement-link {
  color: #3498db;
  text-decoration: none;
  font-weight: 600;
}

.announcement-link:hover {
  text-decoration: underline;
}

.back-home-button {
  margin-top: 20px;
  padding: 10px 20px;
  background: linear-gradient(135deg, #00BFA5, #00897B);
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  width: 100%;
  max-width: 300px;
  display: block;
  margin-left: auto;
  margin-right: auto;
}

.back-home-button:active {
  transform: scale(0.98);
}

.lab-detail-container {
  max-width: 100%;
  margin: 10px auto;
  padding: 15px;
  background-color: #f8f9fa;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
}

@media (min-width: 768px) {
  .lab-detail-container {
    max-width: 750px;
    margin: 20px auto;
    padding: 25px;
  }
}

h2 {
  color: #2c3e50;
  font-size: 1.8rem;
  margin-bottom: 20px;
  text-align: center;
}

.lab-item {
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
  margin-bottom: 20px;
  padding: 20px;
  transition: transform 0.2s ease-in-out;
}

.lab-item:hover {
  transform: translateY(-3px);
}

h3 {
  color: #3498db;
  font-size: 1.4rem;
  margin: 0 0 15px 0;
}

p {
  color: #34495e;
  line-height: 1.6;
  margin-bottom: 10px;
}

strong {
  color: #2c3e50;
  font-weight: 600;
}

.btn {
  display: inline-block;
  background-color: #3498db;
  color: #ffffff;
  text-decoration: none;
  padding: 10px 20px;
  border-radius: 5px;
  transition: background-color 0.3s ease;
  font-weight: 600;
  margin-top: 10px;
}

.btn:hover {
  background-color: #2980b9;
}

.announcements {
  margin-top: 30px;
  background-color: #f1f8ff;
  border-radius: 8px;
  padding: 15px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.announcements h3 {
  color: #2c3e50;
  margin-bottom: 10px;
}

.announcement-scroll {
  height: 120px;
  overflow-y: scroll;
  scrollbar-width: thin;
  scrollbar-color: #3498db #f1f8ff;
}

.announcement-scroll::-webkit-scrollbar {
  width: 8px;
}

.announcement-scroll::-webkit-scrollbar-track {
  background: #f1f8ff;
}

.announcement-scroll::-webkit-scrollbar-thumb {
  background-color: #3498db;
  border-radius: 4px;
  border: 2px solid #f1f8ff;
}

.announcement-content {
  padding-right: 10px;
}

.announcement-item {
  margin-bottom: 15px;
  padding-bottom: 15px;
  border-bottom: 1px solid #e1e8ed;
}

.announcement-item:last-child {
  border-bottom: none;
}

.announcement-item p {
  margin-bottom: 5px;
}

.announcement-link {
  color: #3498db;
  text-decoration: none;
  font-weight: 600;
}

.announcement-link:hover {
  text-decoration: underline;
}

.dialog-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.dialog {
  width: 100%;
  height: 100%;
  background: #fff;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden;
}

.spinner {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  position: absolute;
  background: rgba(255, 255, 255, 0.8);
}

.iframe-content {
  width: 100%;
  height: 100%;
  border: none;
  opacity: 0;
  transition: opacity 0.5s ease;
}

.close-button {
  margin-top: 10px;
  background-color: #e74c3c;
  color:white; padding: 10px; border: none; border-radius: 5px; cursor: pointer; font-size: 1rem; }

  </style>