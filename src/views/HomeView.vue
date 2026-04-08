<template>
  <div class="font-sans antialiased text-slate-900 bg-[#F5F5F5] min-h-screen">
    <NavBar />
    <HeroSection />
    <ServicesSection />
    <WellnessSection />
    <FoodSection />
    <TrainingSection />
    <GallerySection />
    <FaqSection />
    <Footer />
  </div>
</template>

<script setup>
import NavBar from '../components/landing/NavBar.vue'
import HeroSection from '../components/landing/HeroSection.vue'
import ServicesSection from '../components/landing/ServicesSection.vue'
import WellnessSection from '../components/landing/WellnessSection.vue'
import FoodSection from '../components/landing/FoodSection.vue'
import TrainingSection from '../components/landing/TrainingSection.vue'
import GallerySection from '../components/landing/GallerySection.vue'
import FaqSection from '../components/landing/FaqSection.vue'
import Footer from '../components/landing/Footer.vue'
</script>