<template>
    <div class="faq-container">
      <h1 class="faq-title">Frequently Asked Questions</h1>
      <div class="faq-list">
        <div
          v-for="(item, index) in faqs"
          :key="index"
          class="faq-item"
          :class="{ 'faq-item--active': activeIndex === index }"
        >
          <button
            class="faq-question"
            @click="toggleQuestion(index)"
            :aria-expanded="activeIndex === index"
            :aria-controls="'faq-answer-' + index"
          >
            <span class="faq-question__text">{{ item.question }}</span>
            <span class="faq-question__icon">
              {{ activeIndex === index ? '−' : '+' }}
            </span>
          </button>
          <transition
            name="fade"
            @enter="startTransition"
            @leave="endTransition"
          >
            <div
              v-show="activeIndex === index"
              :id="'faq-answer-' + index"
              class="faq-answer"
            >
              <div class="faq-answer__content" v-html="item.answer"></div>
            </div>
          </transition>
        </div>
      </div>
    </div>
<Footer/>
  </template>
  
  <script>
    import Footer from "@/components/Footer.vue";
  export default {
    name: 'Faq',
    components: { Footer },
    data() {
      return {
        activeIndex: null,
        faqs: [
          {
            question: 'How can I access the Virtual Labs?',
            answer: 'All Virtual Labs can be accessed through a common website: <a href="http://www.vlab.co.in" target="_blank">www.vlab.co.in</a>. At the user end, a PC/Smartphone and broadband connectivity enables the user to access Virtual Labs.'
          },
          {
            question: 'How I can find a lab of my interest?',
            answer: 'The Virtual labs are divided into two categories on the Virtual Labs home page:<br><br>a. Discipline Wise<br>b. Institute Wise<br><br>The user can click on any of the categories to find out the lab of their preference or search directly on the home page using:<br><br>1. Search by the name of the Virtual Lab<br>2. Search by Discipline'
          },
          {
            question: 'Is it free to use?',
            answer: 'Yes, it is free of cost to the user.'
          },
          {
            question: 'What are the software requirements for Virtual Labs?',
            answer : 'The Virtual Labs do not require any specific software. Few labs that have software dependency will have a free downloadable link to that software.'
          },
          {
            question: 'When can we use the Virtual Labs?',
            answer: 'Virtual Labs can be accessed and used at anytime and anywhere with the help of the system and internet connection. The simulation-based labs are available 24x7, including weekends.'
          }, 
          {
            question: 'What do I do if I am stuck?',
            answer: 'The users can email their queries to the Virtual Labs support team at support@vlab.co.in.'
          },          {
            question: 'How do I register for using the Virtual Labs?',
            answer: 'The user can directly perform the experiment. On the other hand, some of the simulation virtual labs require registration, for which the user can go to the respective website and do a one-time registration.'
          },          {
            question: 'How do I derive the maximum benefit from Virtual Labs?',
            answer: 'To derive a maximum learning experience, the users are advised to first read all the instructions for conducting the labs. There are "step-by-step" instructions available in each lab to assist the users.'
          },          {
            question: 'I already have a Physical Lab in my college/institute. What benefit will Virtual Lab provide?',
            answer: 'Virtual Lab is a complete Learning Management System. All the relevant information, including the theory, lab manual, additional web resources, video lectures, animated demonstrations, and self-evaluation, are available at a single place. Virtual Labs can be used in a complementary fashion to augment the efficacy of theory-based lectures. Virtual Labs can be effectively used to give lab demonstrations to large classes.'
          },          {
            question: 'How to enroll as a Nodal Centre?',
            answer: 'Institute can enroll as a Nodal Centre by submitting an Expression of Interest (EOI) form which is available on the website under the heading of Become a Nodal Centre. The filled EOI can be submitted to the support email id i.e., support@vlab.co.in.'
          },        
        ]
      }
    },
    methods: {
      toggleQuestion(index) {
        this.activeIndex = this.activeIndex === index ? null : index
      },
      startTransition(element) {
        element.style.height = element.scrollHeight + 'px'
      },
      endTransition(element) {
        element.style.height = '0'
      }
    }
  }
  </script>
  
  <style scoped>
  .faq-container {
    max-width: 800px;
    margin: 0 auto;
    padding: 1rem;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  }
  
  .faq-title {
    color: #005891;
    font-size: 1.5rem;
    margin-bottom: 2rem;
    padding-bottom: 0.5rem;
    border-bottom: 2px solid #e0e0e0;
  }
  
  .faq-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  .faq-item {
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    overflow: hidden;
    transition: all 0.3s ease;
  }
  
  .faq-item--active {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
  
  .faq-question {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    background: #ffffff;
    border: none;
    text-align: left;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .faq-question:hover {
    background: #f5f5f5;
  }
  
  .faq-question__text {
    font-weight: 500;
    font-size: 1rem;
    color: #333;
    flex: 1;
    padding-right: 1rem;
  }
  
  .faq-question__icon {
    font-size: 1.5rem;
    color: #005891;
    min-width: 24px;
    text-align: center;
  }
  
  .faq-answer {
    background: #ffffff;
    overflow: hidden;
    height: 0;
    transition: height 0.3s ease;
  }
  
  .faq-answer__content {
    padding: 0 1rem 1rem;
    color: #666;
    line-height: 1.6;
  }
  
  .faq-answer__content a {
    color: #005891;
    text-decoration: none;
  }
  
  .faq-answer__content a:hover {
    text-decoration: underline;
  }
  
  /* Mobile-first responsive adjustments */
  @media (min-width: 768px) {
    .faq-container {
      padding: 2rem;
    }
  
    .faq-title {
      font-size: 2rem;
    }
  
    .faq-question__text {
      font-size: 1.1rem;
    }
  
    .faq-answer__content {
      padding: 0 2rem 1.5rem;
    }
  }
  
  /* Transitions */
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.3s ease;
  }
  
  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
  </style>