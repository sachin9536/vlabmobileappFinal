<template>
  <div class="list-container">
    <h1>Outreach Portal</h1>
    <button @click="openPortal" class="portal-button">
      Open Outreach Portal
    </button>

    <!-- Dialog for iframe -->
    <div v-if="isDialogVisible" class="dialog-backdrop">
      <div class="dialog">
        <div v-if="!iframeLoaded" ref="spinner" class="spinner">
          <img src="/assets/FadingLine.gif" alt="Loading..." />
        </div>
        <iframe
          :src="portalLink"
          frameborder="0"
          name="iframe"
          title="Outreach Portal"
          id="portalIframe"
          class="iframe-content"
          @load="onIframeLoad"
        ></iframe>
        <button @click="closePortal" class="close-button">
          <h6>Close Portal</h6>
        </button>
      </div>
    </div>

    <!-- Back to Home Button -->
    <button @click="goToHome" class="back-button">Home</button>
  </div>
</template>

<script>
export default {
  name: "OutreachPortal",
  data() {
    return {
      portalLink: "https://centraloutreach.vlabs.co.in/",
      isDialogVisible: false,
      iframeLoaded: false,
    };
  },
  methods: {
    openPortal() {
      this.isDialogVisible = true;
      this.iframeLoaded = false;
      this.$emit('toggle-navbar', false); // Hide navbar on open
    },
    closePortal() {
      this.isDialogVisible = false;
      this.$emit('toggle-navbar', true); // Show navbar on close
    },
    onIframeLoad() {
      const iframe = document.getElementById("portalIframe");
      iframe.style.opacity = "100%";
      this.$refs.spinner.style.display = "none";
      this.iframeLoaded = true;
    },
    goToHome() {
      this.$router.push({ name: "Home" });
    },
  },
};
</script>

<style scoped>
/* Consistent Styling */
body {
  font-family: 'Roboto', sans-serif;
}

.list-container {
  width: 95%;
  text-align: center;
  margin: 16px auto;
}

.list-container h1 {
  font-family: 'Merriweather', serif;
  font-size: 2.6rem;
  margin-bottom: 20px;
  color: #030303;
  text-transform: uppercase;
  letter-spacing: 1.5px;
}

.portal-button {
  font-size: 1.4rem;
  background-color: #f9f9f9;
  padding: 20px 40px;
  border: 2px solid #ddd;
  border-radius: 10px;
  transition: all 0.3s ease;
  color: #00796b;
  font-weight: bold;
  cursor: pointer;
}

.portal-button:hover {
  background-color: #e0f7fa;
  border-color: #00acc1;
  transform: translateY(-5px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  color: #004d40;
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
  font-size: 16px;
  padding: 1em 2.3em;
  cursor: pointer;
  transform: perspective(200px) rotateX(15deg);
  color: white;
  font-weight: 900;
  border: none;
  border-radius: 5px;
  background: linear-gradient(0deg, rgba(63, 94, 251, 1) 0%, rgba(70, 135, 252, 1) 100%);
  box-shadow: rgba(251, 63, 63, 0.2) 0px 40px 29px 0px;
  transition: all 0.3s;
  position: absolute;
  bottom: 2px;
}

.close-button:hover {
  transform: perspective(180px) rotateX(30deg) translateY(2px);
}

.close-button:active {
  transform: perspective(170px) rotateX(36deg) translateY(5px);
}

.back-button {
  margin-top: 20px;
  margin-left: 10px;
  background-color: #00796b;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
}

.back-button:hover {
  background-color: #004d40;
}

h6 {
  margin: 0;
}

/* Responsive Styles */
@media (max-width: 768px) {
  .list-container h1 {
    font-size: 2rem;
  }
}

@media (max-width: 480px) {
  .list-container h1 {
    font-size: 1.6rem;
  }
  .iframe-content {
    height: 90%;
  }
}
</style>
