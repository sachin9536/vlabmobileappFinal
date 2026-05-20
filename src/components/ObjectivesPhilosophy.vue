<template>
  <div class="objectives-philosophy-container">
    <!-- Tab Navigation -->
    <div class="tabs" role="tablist">
      <button
        :class="{ active: activeTab === 'objectives' }"
        @click="activeTab = 'objectives'"
        role="tab"
        :aria-selected="activeTab === 'objectives'"
        aria-controls="objectives-content"
      >
        Objectives
      </button>
      <button
        :class="{ active: activeTab === 'philosophy' }"
        @click="activeTab = 'philosophy'"
        role="tab"
        :aria-selected="activeTab === 'philosophy'"
        aria-controls="philosophy-content"
      >
        The Philosophy
      </button>
    </div>

    <!-- Objectives Content -->
    <div
      v-if="activeTab === 'objectives'"
      id="objectives-content"
      class="content"
      role="tabpanel"
      aria-labelledby="objectives-tab"
    >
      <h2>Objectives</h2>
      <ol>
        <li>To provide remote-access to simulation-based Labs in various disciplines of Science and Engineering.</li>
        <li>To enthuse students to conduct experiments by arousing their curiosity. This would help them in learning basic and advanced concepts through remote experimentation.</li>
        <li>To provide a complete Learning Management System around the Virtual Labs where the students/teachers can avail various tools for learning, including additional web resources, video-lectures, animated demonstrations, and self-evaluation.</li>
      </ol>
    </div>

    <!-- Philosophy Content -->
    <div
      v-if="activeTab === 'philosophy'"
      id="philosophy-content"
      class="content"
      role="tabpanel"
      aria-labelledby="philosophy-tab"
    >
      <h2>The Philosophy</h2>
      <p>
        Good lab facilities and updated lab experiments are critical for any engineering college. Paucity of lab facilities often make it difficult to conduct experiments. Also, good teachers are always a scarce resource. The Virtual Labs project addresses this issue of lack of good lab facilities, as well as trained teachers, by providing remote-access to simulation-based Labs in various disciplines of science and engineering.
      </p>
      <p>
        Another objective is to arouse the curiosity of the students and permit them to learn at their own pace. This student-centric approach facilitates the absorption of basic and advanced concepts through simulation-based experimentation. Internet-based experimentation further permits use of additional web-resources, video-lectures, animated demonstrations, and self-evaluation.
      </p>
      <ul>
        <li>Access to online labs to those engineering colleges that lack these lab facilities</li>
        <li>Access to online labs as a complementary facility to those colleges that already have labs</li>
        <li>Training and skill-set augmentation through workshops and on-site/online training</li>
      </ul>
      <p>
        Virtual labs are any place, any pace, any-time, any-type labs. It is a paradigm shift in student-centric, online education.
      </p>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      activeTab: 'objectives', // default active tab
    };
  },
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@500;600;700&display=swap');

/* Base styles using mobile-first approach */
.objectives-philosophy-container {
  width: 100%;
  padding: 1.25rem;
  margin: 0 auto;
  font-family: 'Inter', sans-serif;
  background: linear-gradient(to bottom, #f8faff 0%, #ffffff 100%);
  border-radius: 12px;
}

/* Tabs Navigation */
.tabs {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
  margin-bottom: 2rem;
  padding: 0.5rem;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.tabs button {
  position: relative;
  padding: 0.75rem 1.25rem;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: #64748b;
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.tabs button:hover {
  color: #1e293b;
  background: rgba(0, 123, 255, 0.05);
}

.tabs button.active {
  background: #00796b;
  color: white;
  font-weight: 600;
  box-shadow: 0 2px 4px rgba(0, 123, 255, 0.2);
}

.tabs button.active::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 50%;
  transform: translateX(-50%);
  width: 20px;
  height: 3px;
  background: #00796b;
  border-radius: 2px;
}

.tabs button:focus {
  outline: 2px solid #00796b;
  outline-offset: 2px;
}

/* Content Area */
.content {
  padding: 1rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

/* Lists and Paragraphs */
ol, ul {
  padding-left: 1.5rem;
  margin: 0 0 1.5rem 0;
  max-width: 100%;
}

li {
  color: #334155;
  font-size: 0.95rem;
  line-height: 1.7;
  margin-bottom: 1rem;
  padding-left: 0.5rem;
}

p {
  color: #334155;
  font-size: 0.95rem;
  line-height: 1.7;
  margin-bottom: 1.25rem;
  text-align: left;
  max-width: 100%;
}

ul li {
  font-style: normal;
  position: relative;
  list-style-type: none;
  padding-left: 1.5rem;
}

ul li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: #00796b;
  font-weight: bold;
}

/* Tablet Breakpoint */
@media (min-width: 768px) {
  .objectives-philosophy-container {
    padding: 2rem;
    max-width: 90%;
  }

  .tabs button {
    padding: 1rem 2rem;
    font-size: 1rem;
  }

  .content {
    padding: 2rem;
  }

  p, li {
    font-size: 1rem;
  }
}

/* Desktop Breakpoint */
@media (min-width: 1024px) {
  .objectives-philosophy-container {
    max-width: 1200px;
    padding: 2.5rem;
  }

  .tabs {
    gap: 1rem;
  }

  .content {
    padding: 2.5rem;
  }

  ol, ul, p {
    max-width: 90%;
    margin-left: auto;
    margin-right: auto;
  }
}

/* Animation for tab transitions */
.content {
  animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
