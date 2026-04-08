<template>
  <nav
    class="fixed top-0 left-0 right-0 w-full flex items-center justify-between px-6 md:px-10 lg:px-16 py-5 bg-[#F5F5F5]/90 backdrop-blur-lg z-50 border-b border-black/5">

    <!-- Left: Logo & Brand -->
    <router-link to="/" class="flex items-center gap-3 group z-[60]">
      <!-- Cat face icon -->
      <div
        class="w-10 h-10 bg-[#1c1e27] rounded-xl flex items-center justify-center group-hover:bg-[#ff734d] transition-all duration-500 shadow-lg shadow-black/5">
        <svg width="24" height="24" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" class="scale-75">
          <path d="M8 4 L4 14 L14 14 Z" fill="white" />
          <path d="M32 4 L36 14 L26 14 Z" fill="white" />
          <path d="M19 27 L20 25.5 L21 27 Z" fill="#ff734d" />
        </svg>
      </div>
      <span class="font-black text-2xl tracking-tighter text-[#1c1e27]">MawCare</span>
    </router-link>

    <!-- Right: Nav Links (Desktop) + Menu Button -->
    <div class="flex items-center gap-4 lg:gap-10 font-bold text-[#495166]">
      <div class="hidden lg:flex items-center gap-10 text-[13px] uppercase tracking-widest">
        <router-link to="/" class="text-[#1c1e27] font-black hover:text-[#ff734d] transition-colors">Home</router-link>
        <a href="/#food" class="hover:text-[#1c1e27] transition-colors">Food</a>
        <a href="/#wellness" class="hover:text-[#1c1e27] transition-colors">Grooming</a>
        <a href="/#training" class="hover:text-[#1c1e27] transition-colors">Training</a>
        <a href="/#faq" class="hover:text-[#1c1e27] transition-colors">FAQ</a>
      </div>

      <!-- Hamburger Button (Z-60 to be on top of the menu) -->
      <button @click="isMobileMenuOpen = !isMobileMenuOpen"
        class="w-11 h-11 bg-[#1c1e27] rounded-full flex items-center justify-center hover:bg-[#ff734d] transition-all duration-300 z-[60] relative shadow-lg shadow-black/10"
        aria-label="Menu">
        <svg v-if="!isMobileMenuOpen" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
          stroke-width="2.5" stroke="white" class="w-5 h-5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="white"
          class="w-5 h-5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Mobile Menu Drawer (Full Screen, High Fidelity) -->
    <Transition name="slide">
      <div v-if="isMobileMenuOpen"
        class="fixed inset-0 bg-white/95 backdrop-blur-2xl z-50 flex flex-col pt-32 px-10 gap-10 overflow-hidden">
        <div class="flex flex-col gap-6">
          <span class="text-[#ff734d] font-black text-xs uppercase tracking-[0.3em]">Menu</span>
          <div class="w-12 h-1 bg-[#1c1e27] rounded-full"></div>
        </div>
        <div class="flex flex-col gap-6">
          <router-link v-for="(link, idx) in [
            { name: 'Home', href: '/' },
            { name: 'Food', href: '/#food' },
            { name: 'Grooming', href: '/#wellness' },
            { name: 'Training', href: '/#training' },
            { name: 'FAQ', href: '/#faq' }
          ]" :key="idx" :to="link.href" @click="isMobileMenuOpen = false"
            class="text-4xl md:text-5xl font-black text-[#1c1e27] hover:text-[#ff734d] transition-all tracking-tighter active:scale-95 origin-left">
            {{ link.name }}
          </router-link>
        </div>
        <!-- Extra decorations for mobile menu -->
        <div class="mt-auto pb-20">
          <p class="text-[#495166] font-bold text-sm">© 2024 MawCare Branding.</p>
        </div>
      </div>
    </Transition>

  </nav>
</template>

<script setup>
import { ref } from 'vue'

const isMobileMenuOpen = ref(false)
</script>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
