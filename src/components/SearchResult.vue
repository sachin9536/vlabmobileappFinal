<!-- <template>
  <div class="search-result-container">
    <div class="lab-card">
      <h1 class="lab-title">{{ labName }}</h1>
      <div class="lab-details">
        <p class="institute-name">Institute: {{ instituteName }}</p>
        <a 
          :href="labLink" 
          target="_blank" 
          class="open-lab-button"
          rel="noopener noreferrer"
        >
          Open Lab
        </a>
        <router-link to="/" class="back-button">
          Back to Home
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SearchResult',
  props: {
    labName: {
      type: String,
      required: true
    },
    instituteName: {
      type: String,
      required: true
    },
    labLink: {
      type: String,
      required: true
    }
  }
}
</script>

<style scoped>
.search-result-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background-color: #f5f5f5;
}

.lab-card {
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 2rem;
  max-width: 600px;
  width: 100%;
}

.lab-title {
  color: #2c3e50;
  margin-bottom: 1.5rem;
  font-size: 2rem;
  border-bottom: 2px solid #eee;
  padding-bottom: 0.5rem;
}

.lab-details {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.institute-name {
  color: #666;
  font-size: 1.1rem;
  margin-bottom: 1.5rem;
}

.open-lab-button {
  background-color: #42b983;
  color: white;
  padding: 0.8rem 1.5rem;
  border-radius: 5px;
  text-decoration: none;
  transition: background-color 0.3s;
  text-align: center;
  font-weight: bold;
}

.open-lab-button:hover {
  background-color: #3aa876;
}

.back-button {
  color: #42b983;
  text-decoration: none;
  margin-top: 1rem;
  text-align: center;
  font-weight: bold;
}

.back-button:hover {
  text-decoration: underline;
}
</style> -->
<template>
  <div class="search-result-container">
    <div class="lab-card">
      <h1 class="lab-title">{{ labName }}</h1>
      <div class="lab-details">
        <p class="institute-name">Institute: {{ instituteName }}</p>
        
        <!-- Open Lab Button -->
        <button 
          @click="openLab(labLink)" 
          class="open-lab-button"
          aria-label="Open lab interface"
        >
          Open Lab
        </button>

        <router-link to="/" replace class="back-button">
          Back to Home
        </router-link>
      </div>
    </div>

    <!-- Iframe Dialog -->
    <div v-if="isDialogVisible" class="dialog-backdrop">
      <div class="dialog">
        <div v-if="!iframeLoaded" ref="spinner" class="spinner">
          <img src="/assets/FadingLine.gif" alt="Loading lab interface" />
        </div>
        <iframe
          :src="currentLabLink"
          frameborder="0"
          name="iframe"
          :title="labName + ' lab interface'"
          class="iframe-content"
          @load="onIframeLoad"
        ></iframe>
        <button 
          @click="closeLab" 
          class="close-button"
          aria-label="Close lab view"
        >
          <span>Close Lab</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue';
import { useRouter } from 'vue-router';
import { store } from '@/store';

export default {
  name: 'SearchResult',
  props: {
    labName: {
      type: String,
      required: true
    },
    instituteName: {
      type: String,
      required: true
    },
    labLink: {
      type: String,
      required: true
    }
  },
  setup(props, { emit }) {
    const router = useRouter();
    const isDialogVisible = ref(false);
    const currentLabLink = ref('');
    const iframeLoaded = ref(false);

    const setViewport = () => {
      document.documentElement.style.overflow = isDialogVisible.value 
        ? 'hidden'
        : '';
    };

    const openLab = (link) => {
      currentLabLink.value = link;
      isDialogVisible.value = true;
      iframeLoaded.value = false;
      store.isIframeOpen = true;
      emit('toggle-navbar', false);
      setViewport();
    };

    const closeLab = () => {
      isDialogVisible.value = false;
      currentLabLink.value = '';
      store.isIframeOpen = false;
      emit('toggle-navbar', true);
      setViewport();
    };

    const onIframeLoad = () => {
      iframeLoaded.value = true;
      const spinner = document.querySelector('.spinner');
      if (spinner) spinner.style.display = 'none';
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

    onMounted(() => {
      // rely on global App.vue back handler for hardware back
    });

    onBeforeUnmount(() => {
      setViewport();
    });

    return {
      isDialogVisible,
      currentLabLink,
      iframeLoaded,
      openLab,
      closeLab,
      onIframeLoad
    };
  }
};
</script>
<style scoped>
/* Add these styles matching your CollegeLabs component */
.search-result-container {
  padding: 1rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.lab-card {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  margin: 1rem 0;
  max-width: 800px;
  width: 100%;
  align-self: center;
}

.lab-title {
  color: #2c3e50;
  font-size: 1.5rem;
  margin-bottom: 1rem;
  line-height: 1.3;
  font-weight: 600;
}

.institute-name {
  color: #666;
  font-size: 1rem;
  margin-bottom: 1.5rem;
}

/* Button styles */
.open-lab-button {
  background: linear-gradient(135deg, #00BFA5, #00897B);
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: transform 0.1s ease, opacity 0.2s ease;
  width: 100%;
  margin-bottom: 1rem;
}

.open-lab-button:active {
  transform: scale(0.98);
  opacity: 0.9;
}

.back-button {
  display: inline-block;
  width: 100%;
  text-align: center;
  color: #00897B;
  text-decoration: none;
  padding: 0.8rem;
  font-weight: 500;
  border: 1px solid #00897B;
  border-radius: 8px;
  transition: background 0.2s ease;
}

.back-button:active {
  background: rgba(0, 137, 123, 0.1);
}

.dialog-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.8);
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

.iframe-content {
  width: 100%;
  height: 100%;
  border: none;
}

.spinner {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1001;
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
  /* box-shadow: rgba(251, 63, 63, 0.2) 0px 40px 29px 0px; */
  will-change: transform;
  transition: all 0.3s;
  bottom:2px;
}
.close-button:active {
  transform: perspective(170px) rotateX(36deg) translateY(5px);
}
.open-lab-button {
  touch-action: manipulation;
  min-height: 48px;
}

.dialog {
  -webkit-overflow-scrolling: touch;
}

.iframe-content {
  touch-action: pan-x pan-y;
}
/* Keep your existing styles for other elements */
</style>