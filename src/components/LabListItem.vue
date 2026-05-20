<template>
  <v-divider v-if="object.divider" :key="idx" :inset="true"></v-divider>
  <div
    v-else
    class="v-list-item v-list-item--one-line"
    @click="pressListItem(object.link)"
  >
    <v-avatar class="mr-3">
      <v-img v-if="object.img" :src="object.img" :style="object.style"></v-img>
      <v-img
        v-else
        src="/assets/default_logo.png"
        style="height: 90%; margin-left: 2px"
      ></v-img>
    </v-avatar>
    <div class="v-list-item__content">
      <v-list-item-title>{{ object.title }}</v-list-item-title>
      <v-list-item-subtitle>{{ object.desc }}</v-list-item-subtitle>
    </div>
  </div>
</template>

<script>
export default {
  name: "LabListItem",
  props: ["object", "idx", "pressListItem"],
};
</script>

<style></style>
