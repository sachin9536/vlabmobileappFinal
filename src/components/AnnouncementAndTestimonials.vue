<template>
  <div class="container">
    <!-- Announcements Section -->
    <section class="announcements">
      <h2>Announcements</h2>
      <ul>
        <li>
          <a href="https://www.education.gov.in/hi/ict-initiatives">
            Various projects/ICT initiatives of the Ministry of Education are available. Click here for more details.
          </a>
        </li>
        <li>
          <a href="https://docs.google.com/document/d/1mX0YMtFk4Dxn_vQBJmUJ8pIOPE2hVf6AscJMdLWd9k8/edit?tab=t.0#">
            Click here to see the tutorial for using Flash-based Labs through Virtual Box.
          </a>
        </li>
        <li>
          <a href="https://drive.google.com/file/d/1FGJ21hQmJ40gtPh264ZS6QDtT11hSTTv/view">
            To enroll as the Nodal Center, submit the Expression of Interest (EOI)_2025
            <span class="new-badge">NEW</span>
          </a>
        </li>
      </ul>
    </section>

    <!-- Video Section -->
    <section class="video">
      <iframe
        width="100%"
        height="315"
        src="https://www.youtube.com/embed/FT2e3UvKteM"
        title="Virtual Labs Video"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      ></iframe>
    </section>

    <!-- Testimonials Section -->
    <section class="testimonials">
      <h2>Testimonials</h2>
      <TransitionGroup 
        name="testimonial-list" 
        tag="div" 
        class="testimonial-list"
      >
        <div class="testimonial-card" v-for="(testimonial, index) in visibleTestimonials" :key="index">
          <p>"{{ testimonial.quote }}"</p>
          <h4>{{ testimonial.author }}</h4>
          <span>{{ testimonial.position }}</span>
        </div>
      </TransitionGroup>
      <button @click="toggleMore" class="more-button">
        <span class="button-text" :class="{ 'rotate': showMore }">
          {{ showMore ? 'less' : 'more' }} &uarr;
        </span>
      </button>
    </section>
  </div>
</template>

<script>
export default {
  data() {
    return {
      showMore: false,
      testimonials: [
        {
          quote:
           "One of the primary advantages associated with the utilization of Virtual Laboratory is the ability for students to engage in self-paced learning. This technology facilitates students in engaging in studying, preparing for, and doing laboratory experiments at their own convenience, regardless of time and location.",
          author: "Dr Mohd Zubair Ansari",
          position: "National Institute of Technology Srinagar",
        },
        {
          quote:
           "Virtual Labs are implemented in USAR, GGSIPU and are useful in understanding the theories and concepts of science or other subjects that cannot be studied alone only by textbooks. It has the great potential to enhance actual laboratory experiences. Furthermore, the best progressive learning and performance for real experiments appears when the virtual laboratory preceded paper-based practical experiments.",
          author: "Dr. Khyati Chopra",
          position: "USAR, GGSIPU",
        },
        {
          quote:
            "Virtual Labs is the knowledge seed for the students of the science and technology domain. Such an astonishing platform would enlighten the learning path of the students before they move to the real lab for the experiments. The students may realize the look and feel of the real lab and optimize the efforts, time, and funds involved in performing the real labs. The best part of Virtual Labs is to use it with personal comfort and convenience.",
          author: "Dr. Pankaj K. Goswami",
          position: "Amity University Uttar Pradesh, Lucknow",
        },
        {
          quote:
           "Virtual lab is a platform which provides an opportunity to understand the theoretical concept in very easy way with the help of simulator. Pretest and post-test feature provided make the self-assessment part easy for the students. This platform provides a wide range of experiments covering almost all kind of domain and it is very beneficial for the students. As a Nodal Coordinator of Virtual Lab for Chameli Devi Group of Institution, I am very much satisfied with virtual lab facility as it helps the students to engage more with self-learning path.",
          author: "Radheshyam Acholia",
          position: "Chameli Devi Group of Institution, Indore",
        },
      ],
    };
  },
  computed: {
    visibleTestimonials() {
      return this.showMore ? this.testimonials : this.testimonials.slice(0, 3);
    },
  },
  methods: {
    toggleMore() {
      this.showMore = !this.showMore;
    },
  },
};
</script>

<style scoped>
/* Mobile-first approach */
.container {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px;
  color: #333;
  margin: 40px 0; /* Add spacing above and below the component */
}

/* Announcements Section */
.announcements {
  background-color: #f1f6fa;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.announcements h2 {
  font-size: 1.5rem;
  color: #0056b3;
}

.announcements ul {
  list-style-type: none;
  padding: 0;
}

.announcements li {
  margin: 10px 0;
  line-height: 1.5;
}

.announcements a {
  color: #007bff;
  text-decoration: none;
}

.new-badge {
  background-color: #e74c3c;
  color: #ffffff;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  margin-left: 5px;
}

/* Video Section */
.video iframe {
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

/* Testimonials Section */
.testimonials {
  text-align: center;
  background-color: #f8f9fa;
  padding: 30px 15px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.testimonials h2 {
  font-size: 1.8rem;
  color: #2c3e50;
  margin-bottom: 25px;
  position: relative;
  display: inline-block;
}

.testimonials h2::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 3px;
  background-color: #007bff;
  border-radius: 2px;
}

.testimonial-list {
  display: flex;
  flex-direction: column;
  gap: 25px;
  max-width: 800px;
  margin: 0 auto;
}

.testimonial-card {
  background-color: white;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border: 1px solid #e9ecef;
  animation: fadeIn 0.5s ease;
}

.testimonial-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
}

.testimonial-card p {
  font-style: italic;
  font-size: 1.1rem;
  line-height: 1.6;
  color: #495057;
  margin-bottom: 15px;
  position: relative;
}

.testimonial-card p::before,
.testimonial-card p::after {
  content: '"';
  color: #007bff;
  font-size: 1.5em;
  font-weight: bold;
}

.testimonial-card h4 {
  margin-top: 15px;
  font-size: 1.2rem;
  font-weight: 600;
  color: #2c3e50;
}

.testimonial-card span {
  font-size: 0.95rem;
  color: #6c757d;
  display: block;
  margin-top: 5px;
}

.more-button {
  background-color: #007bff;
  color: white;
  border: none;
  padding: 12px 30px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  margin-top: 30px;
  border-radius: 25px;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 123, 255, 0.2);
}

.more-button:hover {
  background-color: #0056b3;
  box-shadow: 0 4px 8px rgba(0, 123, 255, 0.3);
}

/* Testimonials Animation */
.testimonial-list-enter-active,
.testimonial-list-leave-active {
  transition: all 0.5s ease;
}

.testimonial-list-enter-from {
  opacity: 0;
  transform: translateY(30px);
}

.testimonial-list-leave-to {
  opacity: 0;
  transform: translateY(-30px);
}

.testimonial-list-move {
  transition: transform 0.5s ease;
}

/* Button Animation */
.button-text {
  display: inline-block;
  transition: transform 0.3s ease;
}

.button-text.rotate {
  transform: rotate(180deg);
}

/* Larger screens */
@media screen and (min-width: 768px) {
  .container {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: flex-start;
    margin: 60px 0; /* Increase spacing for larger screens */
  }

  .announcements,
  .video,
  .testimonials {
    width: 100%;
  }

  .testimonial-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 30px;
    padding: 0 15px;
  }

  .testimonials {
    padding: 40px 20px;
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
