<template>
  <div class="tg-app">
    <div class="wrapper">
      <div class="tg-app-main">
        <router-view></router-view>
      </div>
      <Footer></Footer>
    </div>
  </div>
</template>

<script setup>
import Footer from "@/components/layouts/tg-app/Footer.vue";
</script>
