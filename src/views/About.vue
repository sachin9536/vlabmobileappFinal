<template>
  <v-container class="about-us-container" fluid>
    <v-row class="text-center">
      <v-col cols="12">
        <h1 class="about-title">About Us</h1>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12" md="8" offset-md="2">
        <v-card outlined>
          <v-card-text>
            <h2>Overview</h2>
            <p>
              Virtual Labs project is an initiative of Ministry of Education (MoE), Government of India under the aegis
              of National Mission on Education through Information and Communication Technology (NMEICT). This project is
              a consortium activity of twelve participating institutes, and IIT Delhi is the coordinating institute. It
              is a paradigm shift in ICT-based education. For the first time, such an initiative has been taken-up in
              remote‐experimentation.
            </p>
            <p>
              Under Virtual Labs project, over 100 Virtual Labs consisting of approximately 700+ web-enabled experiments
              were designed for remote-operation and viewing.
            </p>
            <h2>Intended Beneficiaries</h2>
            <ul>
              <li>All students and Faculty Members of Science and Engineering Colleges who do not have access to good lab‐facilities and/or instruments.</li>
              <li>High‐school students, whose inquisitiveness will be triggered, possibly motivating them to take up higher‐studies.</li>
              <li>Researchers in different institutes who can collaborate and share resources.</li>
              <li>Different engineering colleges who can benefit from the content and related teaching resources.</li>
            </ul>
            <p>
              Virtual Labs do not require any additional infrastructural setup for conducting experiments at user premises. The simulations-based experiments can be accessed remotely via internet.
            </p>

            <!-- Image Section -->
            <div class="image-container">
              <img src="/assets/slide9.png" alt="Internet Diagram for Remote Access" class="about-image" />
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
  <Footer />
</template>

<script>
import Footer from "@/components/Footer.vue";
export default {
  components: { Footer },
  name: 'About'
}
</script>

<style scoped>
.about-us-container {
  padding: 40px 20px;
}

.about-title {
  font-family: 'Roboto', sans-serif;
  font-size: 36px;
  font-weight: bold;
  color: #2c3e50;
}

p, ul {
  font-family: 'Roboto', sans-serif;
  font-size: 18px;
  line-height: 1.6;
  color: #34495e;
}

h2 {
  font-family: 'Roboto', sans-serif;
  font-size: 24px;
  margin-top: 20px;
  color: #1e88e5;
}

.image-container {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.about-image {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}
</style>
