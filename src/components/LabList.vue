<template>
  <div class="carousel-container">
    <v-list>
      <LabListItem
        v-for="(listObject, idx) in filteredObjects"
        :key="listObject.id"
        :idx="idx"
        :object="listObject"
        :pressListItem="handleOpenLabDialogue"
        class="carousel-item"
      />
    </v-list>

    <!-- Carousel Navigation Buttons -->
    <button @click="previousItem" class="carousel-nav prev">‹</button>
    <button @click="nextItem" class="carousel-nav next">›</button>

    <!-- Dialogue for lab links -->
    <LabDialogue
      v-model="showDialogue"
      :link="dialogueLink"
      :closeDialogue="handleCloseLabDialogue"
    />
  </div>
</template>

<script>
import { computed, ref } from "vue";
import LabDialogue from "./LabDialogue.vue";
import LabListItem from "./LabListItem.vue";

export default {
  name: "LabList",
  props: ["labObjects"],
  components: { LabDialogue, LabListItem },
  setup(props) {
    const showDialogue = ref(false);
    const dialogueLink = ref(null);
    const currentIndex = ref(0);

    const filteredObjects = computed(() => props.labObjects);

    const handleOpenLabDialogue = (link) => {
      showDialogue.value = true;
      dialogueLink.value = link;
    };

    const handleCloseLabDialogue = () => {
      showDialogue.value = false;
      dialogueLink.value = null;
    };

    const nextItem = () => {
      currentIndex.value =
        (currentIndex.value + 1) % filteredObjects.value.length;
    };

    const previousItem = () => {
      currentIndex.value =
        (currentIndex.value - 1 + filteredObjects.value.length) %
        filteredObjects.value.length;
    };

    return {
      handleOpenLabDialogue,
      handleCloseLabDialogue,
      showDialogue,
      dialogueLink,
      filteredObjects,
      currentIndex,
      nextItem,
      previousItem,
    };
  },
};
</script>

<style scoped>
.carousel-container {
  display: flex;
  flex-direction: column;
  position: relative;
  width: 100%;
  overflow: hidden;
}

.v-list {
  display: flex;
  transition: transform 0.5s ease;
  transform: translateX(calc(-100% * var(--current-index)));
}

.carousel-item {
  min-width: 100%;
  flex: 1 0 auto;
}

.carousel-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.5);
  color: white;
  border: none;
  padding: 1rem;
  font-size: 2rem;
  cursor: pointer;
  z-index: 2;
}

.prev {
  left: 10px;
}

.next {
  right: 10px;
}

/* Transition effect for the carousel */
.v-list {
  transition: transform 0.5s ease-in-out;
}
</style>
