<template>
  <div class="elegant-carousel" :style="{ '--primary-color': primaryColor }">
    <div class="carousel-container" @mouseenter="pauseAutoplay" @mouseleave="resumeAutoplay">
      <div class="slides-wrapper" :style="slideWrapperStyle">
        <div v-for="(slide, index) in slides" :key="index" class="slide">
          <img :src="slide" :alt="`Slide ${index + 1}`" />
          <div class="slide-overlay"></div>
        </div>
      </div>
      
      <button class="nav-button prev" @click="prevSlide" aria-label="Previous slide">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
      </button>
      <button class="nav-button next" @click="nextSlide" aria-label="Next slide">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
      </button>

      <div v-if="showDots" class="dots-container">
        <button
          v-for="(_, index) in slides"
          :key="index"
          :class="['dot', { active: currentSlide === index }]"
          @click="goToSlide(index)"
          :aria-label="`Go to slide ${index + 1}`"
        ></button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'

export default {
  name: 'ElegantCarousel',
  props: {
    slides: {
      type: Array,
      default: () => [
        '/assets/slide1.png',
        '/assets/slide2.jpg',
        '/assets/slide3.jpg',
        '/assets/slide4.jpg',
        '/assets/slide5.png',
        '/assets/slide6.png',
        '/assets/slide7.png'
      ]
    },
    autoplay: {
      type: Boolean,
      default: true
    },
    autoplayDelay: {
      type: Number,
      default: 4000
    },
    showDots: {
      type: Boolean,
      default: true
    },
    primaryColor: {
      type: String,
      default: '#2563eb' // Updated to a modern blue
    }
  },
  setup(props) {
    // Script content remains the same
    const currentSlide = ref(0)
    const autoplayInterval = ref(null)

    const slideWrapperStyle = computed(() => ({
      transform: `translateX(-${currentSlide.value * 100}%)`
    }))

    const nextSlide = () => {
      currentSlide.value = (currentSlide.value + 1) % props.slides.length
    }

    const prevSlide = () => {
      currentSlide.value = (currentSlide.value - 1 + props.slides.length) % props.slides.length
    }

    const goToSlide = (index) => {
      currentSlide.value = index
    }

    const startAutoplay = () => {
      if (props.autoplay) {
        autoplayInterval.value = setInterval(nextSlide, props.autoplayDelay)
      }
    }

    const stopAutoplay = () => {
      clearInterval(autoplayInterval.value)
    }

    const pauseAutoplay = () => {
      if (props.autoplay) {
        stopAutoplay()
      }
    }

    const resumeAutoplay = () => {
      if (props.autoplay) {
        startAutoplay()
      }
    }

    onMounted(() => {
      startAutoplay()
    })

    onBeforeUnmount(() => {
      stopAutoplay()
    })

    watch(() => props.autoplay, (newValue) => {
      if (newValue) {
        startAutoplay()
      } else {
        stopAutoplay()
      }
    })

    return {
      currentSlide,
      slideWrapperStyle,
      nextSlide,
      prevSlide,
      goToSlide,
      pauseAutoplay,
      resumeAutoplay
    }
  }
}
</script>

<style scoped>
/* Base variables and styles */
.elegant-carousel {
  --transition-duration: 0.5s;
  --transition-timing: cubic-bezier(0.4, 0, 0.2, 1);
  --nav-button-size-mobile: 2.5rem;
  --nav-button-size-desktop: 3.5rem;
  --dot-size-mobile: 0.5rem;
  --dot-size-desktop: 0.75rem;
  
  width: 100%;
  max-width: 100%;
  margin: 0 auto;
  font-family: system-ui, -apple-system, sans-serif;
}

/* Container styles */
.carousel-container {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 0.75rem;
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 
              0 2px 4px -2px rgb(0 0 0 / 0.1);
}

/* Slides wrapper and slide styles */
.slides-wrapper {
  display: flex;
  transition: transform var(--transition-duration) var(--transition-timing);
  will-change: transform;
}

.slide {
  position: relative;
  flex: 0 0 100%;
  max-width: 100%;
}

.slide img {
  width: 100%;
  height: 40vh; /* Mobile-first height */
  object-fit: cover;
  display: block;
}

.slide-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 25%;
  background: linear-gradient(to top, 
              rgba(0, 0, 0, 0.3), 
              rgba(0, 0, 0, 0));
  pointer-events: none;
}

/* Navigation buttons */
.nav-button {
  position: absolute;
  top: 50%;
  transform: translateY(-50%) scale(0.95);
  background-color: rgba(255, 255, 255, 0.9);
  color: var(--primary-color);
  border: none;
  width: var(--nav-button-size-mobile);
  height: var(--nav-button-size-mobile);
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s var(--transition-timing);
  opacity: 0;
  backdrop-filter: blur(4px);
  box-shadow: 0 2px 4px rgb(0 0 0 / 0.1);
}

.carousel-container:hover .nav-button {
  opacity: 1;
  transform: translateY(-50%) scale(1);
}

/* Ensure nav buttons are always visible on small screens */
@media (max-width: 768px) {
  .nav-button {
    opacity: 1;
  }
}

.nav-button:hover {
  background-color: var(--primary-color);
  color: white;
  box-shadow: 0 4px 6px rgb(0 0 0 / 0.1);
}

.nav-button:active {
  transform: translateY(-50%) scale(0.95);
}

.nav-button.prev {
  left: 0.75rem;
}

.nav-button.next {
  right: 0.75rem;
}

.nav-button svg {
  width: 1.25rem;
  height: 1.25rem;
}

/* Dots container and dots */
.dots-container {
  position: absolute;
  bottom: 1rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.5rem;
  padding: 0.5rem;
  background-color: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(4px);
  border-radius: 2rem;
}

.dot {
  width: var(--dot-size-mobile);
  height: var(--dot-size-mobile);
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.5);
  border: 2px solid rgba(255, 255, 255, 0.8);
  cursor: pointer;
  transition: all 0.2s var(--transition-timing);
  padding: 0;
}

.dot.active {
  background-color: var(--primary-color);
  border-color: white;
  transform: scale(1.2);
}

/* Tablet and larger screens */
@media (min-width: 768px) {
  .slide img {
    height: 50vh;
  }

  .nav-button {
    width: var(--nav-button-size-desktop);
    height: var(--nav-button-size-desktop);
  }

  .nav-button svg {
    width: 1.5rem;
    height: 1.5rem;
  }

  .nav-button.prev {
    left: 1.5rem;
  }

  .nav-button.next {
    right: 1.5rem;
  }

  .dots-container {
    bottom: 1.5rem;
    gap: 0.75rem;
  }

  .dot {
    width: var(--dot-size-desktop);
    height: var(--dot-size-desktop);
  }
}

/* Desktop screens */
@media (min-width: 1200px) {
  .slide img {
    height: 60vh;
  }

  .carousel-container {
    border-radius: 1rem;
  }
}

/* Reduced motion preferences */
@media (prefers-reduced-motion: reduce) {
  .elegant-carousel {
    --transition-duration: 0s;
  }
}
</style>