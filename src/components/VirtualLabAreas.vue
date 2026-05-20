<template>
  <div class="vlabs-container">
    <h2 class="vlabs-title">
      <span class="vlabs-title-text">Broad Areas of Virtual Labs</span>
    </h2>
    <ul class="lab-areas-list" role="list">
      <li
        v-for="lab in labAreas"
        :key="lab.value"
        class="lab-area-item"
        @click="goToLabDetails(lab)"
        tabindex="0"
        role="button"
        :aria-label="`View ${lab.text} labs`"
      >
        <div class="lab-area-content">
          <span class="lab-area-icon" aria-hidden="true">
            {{ lab.icon}}
          </span>
          <span class="lab-area-text">{{ lab.text }}</span>
        </div>
      </li>
    </ul>
  </div>
</template>

<script>
import { ref } from 'vue';

const scrollPosition = ref(0);

export default {
  name: "VlabsAreas",
  data() {
    return {
      labAreas: [
        { value: "Biotechnology_and_Biomedical_Engineering", text: "Biotechnology and Biomedical Engineering", icon: "🧬" },
        { value: "Chemical_Engineering", text: "Chemical Engineering", icon: "🧪" },
        { value: "Chemical_Sciences", text: "Chemical Sciences", icon: "⚗️" },
        { value: "Civil_Engineering", text: "Civil Engineering", icon: "🏗️" },
        { value: "Computer_Science_and_Engineering", text: "Computer Science and Engineering", icon: "💻" },
        { value: "Electrical_Engineering", text: "Electrical Engineering", icon: "⚡" },
        { value: "Electronics_and_Communications", text: "Electronics and Communications", icon: "📱" },
        { value: "Mechanical_Engineering", text: "Mechanical Engineering", icon: "⚙️" },
        { value: "Physical_Sciences", text: "Physical Sciences", icon: "🔬" },
      ],
    };
  },
  methods: {
    goToLabDetails(lab) {
      scrollPosition.value = window.scrollY; // Save scroll position
      this.$router.push({
        name: "LabDetail",
        params: { labName: lab.value },
      });
    },
    restoreScrollPosition() {
      window.scrollTo(0, scrollPosition.value); // Restore scroll position
    },
    getInitials(text) {
      return text
        .split(' ')
        .map(word => word[0])
        .join('')
        .substring(0, 2)
        .toUpperCase();
    }
  },
  mounted() {
    this.restoreScrollPosition(); // Restore scroll position on mount
  },
};
</script>

<style scoped>
:root {
  --primary-color: #2563eb;
  --primary-hover: #1d4ed8;
  --background-light: #f8fafc;
  --text-primary: #1e293b;
  --text-secondary: #475569;
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  --transition-base: 0.2s ease-in-out;
}

/* Mobile-first base styles */
.vlabs-container {
  padding: 1.25rem;
  max-width: 100%;
  margin: 0 auto;
  background-color: var(--background-light);
  min-height: 100vh;
}

.vlabs-title {
  margin-bottom: 2rem;
  text-align: center;
  position: relative;
  background: rgba(0, 123, 255, 0.05);
}

.vlabs-title-text {
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 2rem;
  font-weight: 800;
  color: #00796b;
  display: inline-block;
  padding-bottom: 0.5rem;
  position: relative;
}

.vlabs-title-text::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 3px;
  background-color: var(--primary-color);
  border-radius: 2px;
}

.lab-areas-list {
  list-style-type: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 1rem;
}

.lab-area-item {
  background-color: white;
  border-radius: 0.75rem;
  padding: 0.75rem; /* Decreased from 1rem */
  cursor: pointer;
  transition: all var(--transition-base);
  border: 1px solid #e2e8f0;
  box-shadow: var(--shadow-sm);
  box-shadow: 0 4px 16px rgba(47, 173, 208, 0.05);
}

.lab-area-content {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.lab-area-icon {
  background-color: var(--primary-color);
  color: rgb(148, 150, 221);
  width: 3rem;
  height: 3rem;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 1.25rem; /* Increased from 0.875rem */
  flex-shrink: 0;
}

.lab-area-text {
  color: var(--text-primary);
  font-size: 1.25rem; /* Increased from 1rem */
  font-weight: 500;
  line-height: 1.4;
}

.lab-area-item:active, 
.lab-area-item:focus {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
  border-color: var(--primary-color);
  outline: none;
  background: rgba(0, 123, 255, 0.05);
}

.lab-area-item:focus-visible {
  outline: 2px solid var(--primary-color);
  outline-offset: 2px;
}

/* Tablet styles */
@media screen and (min-width: 640px) {
  .vlabs-container {
    padding: 2rem;
  }

  .lab-areas-list {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }

  .vlabs-title-text {
    font-size: 2rem;
  }
}

/* Desktop styles */
@media screen and (min-width: 1024px) {
  .vlabs-container {
    padding: 3rem;
    max-width: 1200px;
  }

  .lab-areas-list {
    grid-template-columns: repeat(3, 1fr);
  }

  .vlabs-title-text {
    font-size: 2.25rem;
  }

  .lab-area-item {
    padding: 1.25rem;
  }
}

/* Larger screens */
@media screen and (min-width: 1280px) {
  .lab-areas-list {
    gap: 2rem;
  }
}

/* Dark mode support */
/* @media (prefers-color-scheme: dark) {
  :root {
    --background-light: #0f172a;
    --text-primary: #f8fafc;
    --text-secondary: #cbd5e1;
  }

  .lab-area-item {
    background-color: #1e293b;
    border-color: #334155;
  }

  .lab-area-item:hover {
    border-color: var(--primary-color);
  }
} */

/* Reduced motion preferences */
@media (prefers-reduced-motion: reduce) {
  .lab-area-item {
    transition: none;
  }

  .lab-area-item:hover {
    transform: none;
  }
}
</style>