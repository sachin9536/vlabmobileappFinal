<template>
    <div class="contact-us">
      <v-container>
        <v-breadcrumbs>
          <v-breadcrumbs-item to="/">Home</v-breadcrumbs-item>
          <v-breadcrumbs-item>Contact Us</v-breadcrumbs-item>
        </v-breadcrumbs>
  
        <v-row>
          <v-col cols="12" md="6">
            <h2>Contact Us</h2>
            <p>Wireless Research Lab</p>
            <p>Room No - 206/IIA</p>
            <p>Bharti School of Telecom</p>
            <p>Indian Institute of Technology Delhi</p>
            <p>Hauz Khas, New Delhi-110016, INDIA</p>
            <p><v-icon>mdi-phone</v-icon> : 011-26582050</p>
            <p><v-icon>mdi-email</v-icon> : support@vlab.co.in</p>
          </v-col>
  
          <v-col cols="12" md="6">
            <!-- Google Map Embed -->
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14015.321866673487!2d77.19125698601378!3d28.54497589153708!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce298d62733d1%3A0x9cb10159891d7cf8!2sIndian%20Institute%20Of%20Technology%20Delhi!5e0!3m2!1sen!2sin!4v1601810707096!5m2!1sen!2sin"
              width="100%"
              height="300"
              frameborder="0"
              style="border:0;"
              allowfullscreen=""
              aria-hidden="false"
              tabindex="0"
            ></iframe>
          </v-col>
        </v-row>
      </v-container>
    </div>
    <Footer/>
  </template>
  
  <script>
    import Footer from "@/components/Footer.vue";
  export default {
    components: { Footer },
    name: "ContactUs",
  };
  </script>
  
  <style scoped>
  .contact-us {
    padding: 2rem;
  }
  
  h2 {
    margin-bottom: 1rem;
  }
  
  p {
    font-size: 1.1rem;
    margin: 0.5rem 0;
  }
  </style>
  