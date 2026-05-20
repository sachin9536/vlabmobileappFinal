<template>
    <div class="stats-container">
      <!-- Logo Section -->
      <div class="logo-section">
        <img src="/logos/Outreach_logo_main_1000dpi.png" alt="Vlabs Outreach Logo" class="logo" />
        <h1 class="logo-text">Vlabs Outreach</h1>
      </div>
  
      <!-- Statistics Section -->
      <div class="stats">
        <div class="stat-item nodal">
          <h2>NODAL CENTERS</h2>
          <p>{{ nodalCenters }}</p>
        </div>
        <div class="stat-item usage">
          <h2>USAGE</h2>
          <p>{{ usage }}</p>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        nodalCenters: 1531,  // Replace with dynamic data if needed
        usage: 4679904,      // Replace with dynamic data if needed
      };
    },
  };
  </script>
  
  <style scoped>
  /* Container for the stats */
  .stats-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 15px;
    padding: 15px;
    background-color: #fff;
  }
  
  /* Logo Section */
  .logo-section {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  
  .logo {
    height: 40px; /* Smaller height for mobile */
  }
  
  .logo-text {
    font-size: 20px; /* Reduced font size */
    font-weight: bold;
    color: #6a1b9a; /* Adjust color based on your design */
  }
  
  /* Stats Section */
  .stats {
    display: flex;
    gap: 15px;
    justify-content: center;
    align-items: center;
  }
  
  .stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 8px 15px; /* Reduced padding for mobile */
    color: white;
    border-radius: 8px; /* Rounded corners */
  }
  
  .stat-item.nodal {
    background-color: #9da72f;
  }
  
  .stat-item.usage {
    background-color: #126a8a;
  }
  
  .stat-item h2 {
    font-size: 16px; /* Reduced font size for headers */
    margin: 0;
  }
  
  .stat-item p {
    font-size: 20px; /* Reduced font size for numbers */
    margin: 0;
    font-weight: bold;
  }
  
  /* Responsive Design */
  @media screen and (max-width: 768px) {
    .stats-container {
      gap: 10px; /* Less gap between elements */
    }
  
    .stats {
      flex-direction: column;
      gap: 10px; /* Less gap for stat items */
    }
  
    .stat-item {
      padding: 8px 10px; /* Even more compact padding */
    }
  
    .stat-item h2 {
      font-size: 14px; /* Smaller header text on mobile */
    }
  
    .stat-item p {
      font-size: 18px; /* Smaller number text on mobile */
    }
  
    .logo {
      height: 30px; /* Smaller logo size */
    }
  
    .logo-text {
      font-size: 18px; /* Smaller logo text */
    }
  }
  </style>
  