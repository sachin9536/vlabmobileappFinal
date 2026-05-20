<template>
  <div class="list-container">
    <h1>Labs developed by {{ formatCollegeName(collegeName) }}</h1>
    
    <!-- Labs List -->
    <ul class="list">
      <li v-for="lab in labs" :key="lab.link" class="list-item">
        <a @click.prevent="openLab(lab.link)" href="#" class="list-link">{{ formatLabName(lab.text) }}</a>
      </li>
    </ul>

    <!-- Contact Section -->
    <div class="contact-card" v-if="contactInfo">
      <h2>Contact Us</h2>
      <div class="contact-content">
        <div class="contact-details">
          <div class="contact-item">
            <!-- <span class="contact-label">Contact Person:</span> -->
            <span class="contact-value">{{ contactInfo.contactPerson }}</span>
          </div>
          <div class="contact-item">
            <!-- <span class="contact-label">Position:</span> -->
            <span class="contact-value">{{ contactInfo.position }}</span>
          </div>
          <div class="contact-item">
            <!-- <span class="contact-label">Institution:</span> -->
            <span class="contact-value">{{ contactInfo.institution }}</span>
          </div>
          <div class="contact-actions">
            <a :href="`tel:${contactInfo.phone}`" class="contact-button phone">
              <span class="contact-icon">📞</span>
              <span>{{ formatPhone(contactInfo.phone) }}</span>
            </a>
            <a :href="`mailto:${contactInfo.email}`" class="contact-button email">
              <span class="contact-icon">✉️</span>
              <span>{{ contactInfo.email }}</span>
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Dialog for iframe -->
    <div v-if="isDialogVisible" class="dialog-backdrop">
      <div class="dialog">
        <div v-if="!iframeLoaded" ref="spinner" class="spinner">
          <img src="/assets/FadingLine.gif" />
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

    <!-- Back to Home Button -->
    <button @click="goBack" class="back-button">Back to Home</button>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { useRouter } from 'vue-router';
import { store } from '@/store';

const emit = defineEmits(['toggle-navbar']);
const props = defineProps(['collegeLink']);
const router = useRouter();
const collegeName = ref('');
const labs = ref([]);
const contactInfo = ref(null);
const isDialogVisible = ref(false);
const currentLabLink = ref('');
const iframeLoaded = ref(false);

onMounted(async () => {
  await fetchLabs();
  collegeName.value = formatCollegeName(props.collegeLink);
});

const fetchLabs = async () => {
  try {
    const encodedCollegeLink = encodeURIComponent(props.collegeLink.toUpperCase());
    const response = await fetch(`/labs_${encodedCollegeLink}.json`);

    if (!response.ok) {
      throw new Error(`Failed to fetch labs for ${collegeName.value}: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    labs.value = data.labs;
    contactInfo.value = data.contactInfo;
  } catch (error) {
    console.error("Error fetching labs:", error);
  }
};

const formatPhone = (phone) => {
  return phone.replace(/(\+\d{2})(\d{3})(\d{4})(\d{3})/, '$1 $2 $3 $4');
};

const formatCollegeName = (name) => name.replace(/_/g, ' ');
const formatLabName = (name) => name.replace(/_/g, ' ');

const openLab = (link) => {
  currentLabLink.value = link;
  isDialogVisible.value = true;
  iframeLoaded.value = false;
  store.isIframeOpen = true;
  emit('toggle-navbar', false);
};

const closeLab = () => {
  isDialogVisible.value = false; // Close the iframe
  currentLabLink.value = ''; // Clear current lab link
  store.isIframeOpen = false; // Update the store state
  emit('toggle-navbar', true); // Restore the navbar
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
  document.querySelector('.spinner').style.display = 'none';
  iframeLoaded.value = true;
};

const goBack = () => {
  router.push({ name: 'Home' });
};
</script>

<style scoped>
body {
  font-family: 'Roboto', sans-serif;
}

.list-container {
  max-width: 90%;
  margin: 20px auto;
  padding: 20px;
  background-color: #f9fafb;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.list-container h1 {
  font-family: 'Merriweather', serif;
  font-size: 2.4rem;
  color: #333;
  margin-bottom: 20px;
  text-transform: uppercase;
  letter-spacing: 1.2px;
}

.list {
  list-style-type: none;
  padding: 0;
  margin: 0 0 2rem 0; /* Added bottom margin for spacing above contact card */
  display: grid;
  gap: 20px;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
}

.list-item {
  padding: 16px;
  border-radius: 8px;
  background-color: #ffffff;
  transition: transform 0.3s, box-shadow 0.3s;
  font-size: 1.5rem;
  border: 1px solid #ddd;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.list-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.list-link {
  color: #00796b;
  font-weight: 600;
  text-decoration: none;
}

.list-link:hover {
  color: #004d40;
  text-decoration: underline;
}

/* Dialog Styling */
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
  /* Prevent extra scroll area below Close Lab button by flexing iframe within dialog */
  flex: 1 1 auto;
}

/* Button Styling */
/* Base Button Reset */
button {
  appearance: none;
  border: none;
  outline: none;
  cursor: pointer;
  position: relative;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
  white-space: nowrap;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Primary Button Styling */
button {
  font-size: 0.95rem;
  padding: 0.8em 1.8em;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: #ffffff;
  border-radius: 8px;
  background: linear-gradient(135deg, #4776E6, #8E54E9);
  /* box-shadow: 0 4px 16px rgba(71, 118, 230, 0.2),
              0 2px 4px rgba(71, 118, 230, 0.1); */
  transform: translateY(0);
  will-change: transform;
  isolation: isolate;
}

button::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 8px;
  background: linear-gradient(135deg, #5885F9, #9E64F9);
  opacity: 0;
  transition: opacity 0.2s ease;
}

/* button:hover {
  transform: translateY(-2px);
} */

/* button:hover::before {
  opacity: 1;
} */

button:active {
  transform: translateY(1px);
  /* box-shadow: 0 2px 8px rgba(71, 118, 230, 0.15); */
}

/* Close Lab Button Styling */
/* .close-lab-btn {
  font-size: 0.9rem;
  padding: 0.7em 1.4em;
  background: linear-gradient(135deg, #FF416C, #FF4B2B);
  border-radius: 6px;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(255, 65, 108, 0.2);
  margin: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5em;
}

.close-lab-btn::before {
  background: linear-gradient(135deg, #FF517B, #FF5C3A);
}

.close-lab-btn:hover {
  box-shadow: 0 6px 16px rgba(255, 65, 108, 0.25);
}

.close-lab-btn:active {
  background: linear-gradient(135deg, #E63960, #E64326);
  box-shadow: 0 2px 8px rgba(255, 65, 108, 0.15);
} */
.close-button {
  background-color: #00796b;
  color: white;
  border: none;
  cursor: pointer;
  padding: 10px 20px;
  font-size: 1rem;
  margin-top: 10px;
background: linear-gradient(135deg, #00BFA5, #00897B);
  /* box-shadow: rgba(251, 63, 63, 0.2) 0px 40px 29px 0px; */
  will-change: transform;
  transition: all 0.3s;
  bottom:2px;
}
.close-button:active {
  transform: perspective(170px) rotateX(36deg) translateY(5px);
}

/* Back Button Styling */
.back-button {
  font-size: 0.95rem;
  /* padding: 0.8em 1.6em; */
  background: linear-gradient(135deg, #00BFA5, #00897B);
  border-radius: 8px;
  font-weight: 600;
  /* box-shadow: 0 4px 12px rgba(0, 191, 165, 0.2); */
  margin-top: 1.5rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  /* gap: 0.5em; */
}

/* .back-button::before {
  background: linear-gradient(135deg, #00CEB4, #00988A);
} */

/* .back-button:hover {
  box-shadow: 0 6px 16px rgba(0, 191, 165, 0.25);
} */
/* 
.back-button:active {
  background: linear-gradient(135deg, #00A693, #007A6A);
  box-shadow: 0 2px 8px rgba(0, 191, 165, 0.15);
} */

/* Mobile Optimizations */
@media (max-width: 480px) {
  button {
    font-size: 0.9rem;
    padding: 0.75em 1.5em;
  }
  
  .back-button {
    width: 100%;
    margin: 1rem 0;
    justify-content: center;
  }
  
  .close-lab-btn {
    width: auto;
    margin: 0;
    /* padding: 0.65em 1.3em; */
  }
  
  /* Remove any bottom margin/padding that might cause spacing */
  .close-lab-btn:last-child {
    margin-bottom: 0;
    /* padding-bottom: 0.65em; */
  }
}
/* Responsive styles */
@media (max-width: 768px) {
  .list-container h1 {
    font-size: 2rem;
  }

  .list-item {
    font-size: 1rem;
    padding: 14px;
  }
}

@media (max-width: 480px) {
  .list-container h1 {
    font-size: 1.6rem;
  }

  .list-item {
    font-size: 0.9rem;
    padding: 12px;
  }

  .iframe-content {
    height: 90%;
  }
}

/* Contact Card Styles */
.contact-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  margin: 2rem auto;
  max-width: 600px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.contact-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
}

.contact-card h2 {
  font-size: 1.5rem;
  color: #2d3748;
  margin-bottom: 1.5rem;
  text-align: center;
  font-weight: 600;
}

.contact-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.contact-details {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.contact-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.contact-label {
  font-size: 0.875rem;
  color: #64748b;
  font-weight: 500;
}

.contact-value {
  font-size: 1rem;
  color: #1e293b;
  font-weight: 500;
}

.contact-actions {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1rem;
}

.contact-button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 500;
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.contact-button:hover {
  transform: translateY(-2px);
}

.contact-button.phone {
  background-color: #4776E6;
  color: white;
}

.contact-button.email {
  background-color: #8E54E9;
  color: white;
}

.contact-icon {
  font-size: 1.25rem;
}

/* Back button positioning */
.back-button {
  margin-top: 1rem; /* Reduced top margin since contact card is now above */
}

/* Mobile Optimizations */
@media (max-width: 640px) {
  .contact-card {
    margin: 1.5rem auto;
    padding: 1rem;
  }

  .contact-card h2 {
    font-size: 1.25rem;
    margin-bottom: 1rem;
  }

  .contact-button {
    padding: 0.625rem 0.875rem;
    font-size: 0.875rem;
  }

  .contact-icon {
    font-size: 1rem;
  }
}

/* Tablet and larger screens */
@media (min-width: 768px) {
  .contact-actions {
    flex-direction: row;
    justify-content: center;
  }

  .contact-button {
    flex: 1;
    justify-content: center;
    max-width: 250px;
  }
}
</style>
