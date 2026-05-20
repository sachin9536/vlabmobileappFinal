
/* 
Community Links 
Sakshat Portal - https://proposal.sakshat.ac.in/scholarship/index.php/scholarship/scholarship-user/home
Outreach Portal - http://outreach.vlabs.ac.in/
FAQ: Virtual Labs - https://vlab.co.in/faq

Contact Us
Phone: General Information: 011-26582050
Email: support@vlabs.ac.in
 */
<!-- </style> -->
<template>
  <footer id="footer">
    <div class="footer-container">
      <!-- Quick Links -->
      <div class="footer-col">
        <h6 class="footer-title">Quick Links</h6>
        <ul class="footer-list">
          <li><a href="http://38.100.110.143/feedback/feedback.html">Lab Feedback Form</a></li>
          <li><a href="http://38.100.110.143/labassessment/assessmentform.html">Lab Assessment Form</a></li>
          <li><router-link to="/faq">Faq</router-link></li>
          <li><a href="http://www.sakshat.ac.in/">Shakshat Portal</a></li>
        </ul>
      </div>

      <!-- About VLAB -->
      <div class="footer-col">
        <h6 class="footer-title">About VLAB</h6>
        <ul>
          <li><router-link to="/">Home</router-link></li>
          <li><router-link to="/about">About Us</router-link></li>
          <li><router-link to="/contact">Contact Us</router-link></li>
        </ul>
      </div>

      <!-- Get In Touch -->
      <div class="footer-col">
        <h6 class="footer-title">Get In Touch With Us</h6>
        <ul class="contact-info">
          <li><a href="mailto:support@vlab.co.in">📧 support@vlab.co.in</a></li>
          <li>📞 Phone: 011-26582050</li>
          <li>
            🏠 Address: Wireless Research Lab, Room No - 206/IIA, Bharti School of Telecom,
            IIT Delhi, Hauz Khas, New Delhi - 110016
          </li>
        </ul>
      </div>

      <!-- QR Code -->
      <div class="footer-col qr-code">
        <img src="/assets/qr-code.png" alt="QR Code" />
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: "Footer",
};
</script>

<style scoped>
#footer {
  background-color: #0A0F3D;
  color: #dee0e1;
  font-family: 'Arial', sans-serif;
  padding: 40px 20px;
}

.footer-container {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  padding: 0 2rem;
}

.footer-col {
  flex: 1;
  min-width: 220px;
  margin-bottom: 20px;
}

.footer-title {
  font-size: 1.25rem;
  margin-bottom: 10px;
  font-weight: bold;
  color: #fff;
  font-weight: 600;

}
.footer-title:after {
  background-color: #3ec1d5;
}
ul {
  list-style-type: none;
  padding: 0;
}

ul li {
  margin-bottom: 10px;
}

ul li a {
  color: #dee0e1;
  text-decoration: none;
  font-size: 1rem;
}

ul li a:hover {
  color: #3ec1d5;
}

.contact-info {
  line-height: 1.6;
}

.qr-code img {
  width: 150px;
  height: 150px;
  border-radius: 5px;
}

/* Responsive Design */
@media screen and (max-width: 768px) {
  .footer-container {
    flex-direction: column;
    align-items: center;
  }

  .footer-col {
    text-align: center;
    margin-bottom: 30px;
  }

  .qr-code img {
    margin-top: 20px;
  }
}
</style>

