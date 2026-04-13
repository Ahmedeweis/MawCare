<template>
  <nav class="fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 px-6 md:px-10 lg:px-16 py-6"
    :class="[isScrolled ? 'bg-white/80 backdrop-blur-xl shadow-sm py-4' : 'bg-transparent']">

    <div class="max-w-[1600px] mx-auto grid grid-cols-2 lg:grid-cols-3 items-center w-full">

      <!-- Left: Navigation Links (Desktop) -->
      <div class="hidden lg:flex items-center gap-10">
        <router-link v-for="link in [
          { name: 'Home', href: '/#home' },
          { name: 'Food', href: '/food' },
          { name: 'Grooming', href: '/#wellness' }
        ]" :key="link.name" :to="link.href"
          class="text-[15px] font-bold text-[#1c1e27] hover:text-[#ff734d] transition-all duration-300">
          {{ link.name }}
        </router-link>
      </div>

      <!-- Center: Logo & Brand -->
      <div class="flex lg:justify-center items-center">
        <router-link to="/" class="flex items-center gap-2 group">
          <div class="w-8 h-8 flex items-center justify-center">
            <img src="/logo.png" alt="MawCare Logo" class="w-12 h-12 object-contain" />
          </div>
          <span class="font-black text-2xl tracking-tighter text-[#1c1e27]">MawCare</span>
        </router-link>
      </div>

      <!-- Right: About, Plans & Menu Button -->
      <div class="flex items-center justify-end gap-6 md:gap-10">
        <div class="hidden lg:flex items-center gap-10">
          <router-link to="/#training"
            class="text-[15px] font-bold text-[#1c1e27] hover:text-[#ff734d] transition-all duration-300">Training</router-link>
          <router-link to="/#faq"
            class="text-[15px] font-bold text-[#1c1e27] hover:text-[#ff734d] transition-all duration-300">FAQ</router-link>
        </div>

        <!-- Mobile Menu Button -->
        <button @click="isMobileMenuOpen = !isMobileMenuOpen"
          class="w-11 h-11 bg-[#1c1e27] rounded-full flex items-center justify-center hover:bg-[#ff734d] transition-all duration-300 z-[60] relative shadow-lg shadow-black/10 lg:hidden"
          aria-label="Menu">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="white"
            class="w-5 h-5">
            <path v-if="!isMobileMenuOpen" stroke-linecap="round" stroke-linejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"></path>
            <path v-else stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>

    </div>

    <!-- Mobile Menu Drawer -->
    <Transition name="slide">
      <div v-if="isMobileMenuOpen"
        class="fixed inset-0 bg-white/95 backdrop-blur-2xl z-50 flex flex-col pt-32 px-10 gap-10 overflow-hidden">
        <div class="flex flex-col gap-6">
          <span class="text-[#ff734d] font-black text-xs uppercase tracking-[0.3em]">Menu</span>
          <div class="w-12 h-1 bg-[#1c1e27] rounded-full"></div>
        </div>
        <div class="flex flex-col gap-6">
          <router-link v-for="(link, idx) in [
            { name: 'Home', href: '/#home' },
            { name: 'Food', href: '/food' },
            { name: 'Grooming', href: '/#wellness' },
            { name: 'Training', href: '/#training' },
            { name: 'FAQ', href: '/#faq' }
          ]" :key="idx" :to="link.href" @click="isMobileMenuOpen = false"
            class="text-4xl md:text-5xl font-black text-[#1c1e27] hover:text-[#ff734d] transition-all tracking-tighter active:scale-95 origin-left">
            {{ link.name }}
          </router-link>
        </div>

        <div class="mt-auto pb-20">
          <p class="text-[#495166] font-bold text-sm">© 2024 MawCare Branding.</p>
        </div>
      </div>
    </Transition>


  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'

const isMobileMenuOpen = ref(false)
const isScrolled = ref(false)
const route = useRoute()

watch(() => route.fullPath, () => {
  isMobileMenuOpen.value = false
})

watch(isMobileMenuOpen, (isOpen) => {
  if (isOpen) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
})

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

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
