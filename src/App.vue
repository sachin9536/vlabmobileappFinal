<!-- <template>
  <router-view />
</template>
<script setup>
import { store } from './store';
import { onMounted, onUnmounted, watch } from 'vue';
import { App } from '@capacitor/app';
import { useRouter } from 'vue-router';

const router = useRouter();
let backPressedOnce = false;

// Back button handler
const handleBackButton = () => {
  const currentRoute = router.currentRoute.value.name;

  if (currentRoute === 'CollegeLabs' && store.isIframeOpen) {
    // Close iframe if open
    store.isIframeOpen = false;
  } else if (currentRoute === 'CollegeLabs') {
    // Navigate to Home if no iframe is open
    router.push({ name: 'Home' });
  } else if (currentRoute === 'LabDetail' && store.isIframeOpen) {
    // Close iframe if open
    store.isIframeOpen = false;
  } else if (currentRoute === 'LabDetail') {
    // Navigate to Broad Areas if no iframe is open
    router.push({ name: 'VlabsAreas' });
  } else if (currentRoute === 'ParticipatingInstitutes') {
    // Navigate back to Home from Participating Institutes
    router.push({ name: 'Home' });
  } else if (currentRoute === 'Home') {
    // Exit the app if on Home and back is pressed twice
    if (backPressedOnce) {
      App.exitApp();
    } else {
      backPressedOnce = true;
      setTimeout(() => (backPressedOnce = false), 2000);
    }
  } else {
    // Normal back navigation for other routes
    router.back();
  }
};

// Register and clean up the back button and Escape key listeners
const setupBackButtonListeners = () => {
  App.addListener('backButton', handleBackButton);
  window.addEventListener('keydown', escKeyHandler);
};

const removeBackButtonListeners = () => {
  App.removeAllListeners();
  window.removeEventListener('keydown', escKeyHandler);
};

// Escape key handler
const escKeyHandler = (event) => {
  if (event.key === 'Escape') {
    handleBackButton();
  }
};

// Initialize listeners on mount and clean up on unmount
onMounted(setupBackButtonListeners);
onUnmounted(removeBackButtonListeners);

// Watch for route changes to reset iframe state and back button press status
watch(
  () => router.currentRoute.value.name,
  (newRouteName, oldRouteName) => {
    if (oldRouteName === 'CollegeLabs' && newRouteName !== 'CollegeLabs') {
      store.isIframeOpen = false; // Close iframe if leaving CollegeLabs
    }
    if (newRouteName !== 'Home') {
      backPressedOnce = false; // Reset back button press status when leaving Home
    }
  }
);
</script> -->

<template>
  <div class="app-container">
    <router-view />
  </div>
</template>

<script setup>
import { store } from './store';
import { onMounted, onUnmounted, watch } from 'vue';
import { App } from '@capacitor/app';
import { useRouter } from 'vue-router';
import { StatusBar, Style } from '@capacitor/status-bar'; // 👈 StatusBar import
import { Capacitor } from '@capacitor/core';

const router = useRouter();
let backPressedOnce = false;

// Back button handler
const handleBackButton = () => {
  const currentRoute = router.currentRoute.value.name;

  if (currentRoute === 'Home') {
    if (backPressedOnce) {
      App.exitApp();
    } else {
      backPressedOnce = true;
      setTimeout(() => (backPressedOnce = false), 2000);
    }
  } else if (
    currentRoute === 'CollegeLabs' ||
    currentRoute === 'LabDetail' ||
    currentRoute === 'SearchResult'
  ) {
    if (store.isIframeOpen) {
      // Close iframe first; route-level components react via store.isIframeOpen watcher
      store.isIframeOpen = false;
    } else {
      // No iframe open on these routes: unwind actual history
      router.back();
    }
  } else {
    // Default: go back in history
    router.back();
  }
};

// Escape key handler
const escKeyHandler = (event) => {
  if (event.key === 'Escape') {
    handleBackButton();
  }
};

// Register and clean up the back button and Escape key listeners
const setupBackButtonListeners = () => {
  App.addListener('backButton', handleBackButton);
  window.addEventListener('keydown', escKeyHandler);
};

const removeBackButtonListeners = () => {
  App.removeAllListeners();
  window.removeEventListener('keydown', escKeyHandler);
};

// Initialize listeners and status bar config on mount
onMounted(() => {
  setupBackButtonListeners();

  // 👇 Configure StatusBar for iOS notch handling (native platforms only)
  if (Capacitor.isNativePlatform()) {
    StatusBar.setOverlaysWebView({ overlay: false });
    StatusBar.setStyle({ style: Style.Dark }); // Choose Dark or Light as needed
  }
});

onUnmounted(removeBackButtonListeners);

// Watch for route changes
watch(
  () => router.currentRoute.value.name,
  (newRouteName) => {
    if (newRouteName !== 'Home') {
      backPressedOnce = false;
    }
  }
);
</script>

<style>
html,
body {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  height: 100%;
  width: 100%;
  background-color: white;
}

.app-container {
  padding-top: env(safe-area-inset-top);
  padding-bottom: env(safe-area-inset-bottom);
  padding-left: env(safe-area-inset-left);
  padding-right: env(safe-area-inset-right);
}
</style>
