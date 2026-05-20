<!-- <template>
  <v-app id="inspire">
    <v-navigation-drawer v-model="drawer" v-if="showNavbar">
     
    </v-navigation-drawer>

    <v-app-bar v-if="showNavbar">
      <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>

      <v-toolbar-title>
        <h2>Vlabs Mobile</h2>
      </v-toolbar-title>

      <img
        id="navbar-logo-img"
        src="/assets/Vlabs_transparent_logo_without_text.png"
      />
    </v-app-bar>

    <v-main>
     
      <router-view @toggle-navbar="toggleNavbar" />
    </v-main>
  </v-app>
</template>

<script>
export default {
  data: () => ({
    drawer: null,
    showNavbar: true,
  }),
  methods: {
    toggleNavbar(show) {
      this.showNavbar = show;
    },
  },
};
</script>

<style scoped>
#navbar-logo-img {
  height: 65%;
  margin-right: 3%;
}

h2 {
  margin: 0;
  font-size: 2rem;
}
</style> -->
<template>
  <v-app id="inspire">
    <!-- Navigation Drawer -->
    <v-navigation-drawer
      v-model="drawer"
      v-if="showNavbar"
      app
    >
      <!-- Drawer content -->
      <v-list>
        <v-list-item
          link
          @click="navigateTo('Home')"
        >
          <v-icon color="green" class="mr-2">mdi-home</v-icon>
          <v-list-item-title>Home</v-list-item-title>
        </v-list-item>

        <v-list-item
          link
          @click="navigateTo('OutreachPortal')"
        >
          <v-icon color="green" class="mr-2">mdi-office-building</v-icon>
          <v-list-item-title>Outreach Portal</v-list-item-title>
        </v-list-item>

        <v-list-item
          link
          @click="navigateTo('ParticipatingInstitutes')"
        >
          <v-icon color="green" class="mr-2">mdi-school</v-icon>
          <v-list-item-title>Participating Institutes</v-list-item-title>
        </v-list-item>

        <v-list-item
          href="https://nmeict.ac.in/"
          target="_blank"
        >
          <v-icon color="green" class="mr-2">mdi-library</v-icon>
          <v-list-item-title>NMEICT</v-list-item-title>
        </v-list-item>

        <v-list-item
          link
          @click="navigateTo('Contact')"
        >
          <v-icon color="green" class="mr-2">mdi-phone</v-icon>
          <v-list-item-title>Contact Us</v-list-item-title>
        </v-list-item>

        <v-list-item
          link
          @click="navigateTo('About')"
        >
          <v-icon color="green" class="mr-2">mdi-information-outline</v-icon>
          <v-list-item-title>About Us</v-list-item-title>
        </v-list-item>

        <v-divider></v-divider>

        <v-list-item
          link
          @click="navigateTo('Faq')"
        >
          <v-icon color="green" class="mr-2">mdi-help-circle-outline</v-icon>
          <v-list-item-title>FAQ</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- App Bar -->
    <v-app-bar v-if="showNavbar" app>
      <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>
      <v-toolbar-title>
        <h2></h2>
      </v-toolbar-title>
      <img
        id="navbar-logo-img"
        src="/assets/Vlabs_transparent_logo_without_text.png"
        alt="Logo"
      />
    </v-app-bar>

    <!-- Main Content -->
    <v-main>
      <router-view @toggle-navbar="toggleNavbar" />
    </v-main>
  </v-app>
</template>


<script>
export default {
  data: () => ({
    drawer: false, // Default state for drawer
    showNavbar: true, // Default visibility state for the navigation and app bar
  }),
  watch: {
    // Watch for route changes
    $route(to) {
      // Set showNavbar based on the route
      this.showNavbar = !to.matched.some(record => record.meta.iframe);
    },
  },
  methods: {
    toggleNavbar(show) {
      this.showNavbar = show; // Update navbar visibility based on event
    },
    navigateTo(route) {
      this.$router.push({ name: route });
    },
  },
};
</script>

<style scoped>
#navbar-logo-img {
  height: 65%;
  margin-right: 3%;
}

h2 {
  margin: 0;
  font-size: 2rem;
}
</style>
