<template>
  <footer class="bg-[#1c1e27] text-white">

    <!-- Main Footer Content -->
    <div class="max-w-[1400px] mx-auto px-8 lg:px-16 py-16 grid grid-cols-1 md:grid-cols-3 gap-16">

      <!-- Col 1: Brand -->
      <div class="flex flex-col gap-6">
        <!-- Logo -->
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-[#ff734d] rounded-xl flex items-center justify-center shrink-0">
            <!-- Paw icon -->
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" class="w-6 h-6">
              <path
                d="M12 21.5c-4 0-6.5-2.5-7-6.5-.2-2 .5-4 2-5 1.7-1.3 4.3-.8 5 0 .7-.8 3.3-1.3 5 0 1.5 1 2.2 3 2 5-.5 4-3 6.5-7 6.5zM7.5 7C6.1 7 5 5.9 5 4.5S6.1 2 7.5 2 10 3.1 10 4.5 8.9 7 7.5 7zm9 0C15.1 7 14 5.9 14 4.5S15.1 2 16.5 2 19 3.1 19 4.5 17.9 7 16.5 7zM4 12c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm16 0c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
            </svg>
          </div>
          <span class="text-2xl font-black tracking-tight">
            <span class="text-[#ff734d]">Maw</span>care
          </span>
        </div>

        <p class="text-white/60 text-base font-medium leading-snug">
          Purr-Fect Care For Your Furry Friends
        </p>

        <!-- Social Icons -->
        <div class="flex items-center gap-3 mt-2">
          <a href="#"
            class="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center hover:bg-[#ff734d] transition-colors duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
            </svg>
          </a>
          <a href="#"
            class="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center hover:bg-[#ff734d] transition-colors duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
          <a href="#"
            class="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center hover:bg-[#ff734d] transition-colors duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </a>
          <a href="#"
            class="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center hover:bg-[#ff734d] transition-colors duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path
                d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z">
              </path>
              <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"></polygon>
            </svg>
          </a>
        </div>
      </div>

      <!-- Col 2: Quick Links (2-column grid) -->
      <div>
        <h4 class="font-black text-lg mb-8">Quick Links</h4>
        <div class="grid grid-cols-2 gap-x-8 gap-y-4">
          <a href="#" class="text-white/60 text-base font-medium hover:text-white transition-colors">About Us</a>
          <a href="#" class="text-white/60 text-base font-medium hover:text-white transition-colors">Grooming
            Packages</a>
          <a href="#" class="text-white/60 text-base font-medium hover:text-white transition-colors">Training</a>
          <a href="#" class="text-white/60 text-base font-medium hover:text-white transition-colors">Wellness
            Consultations</a>
          <a href="#" class="text-white/60 text-base font-medium hover:text-white transition-colors">Cat Boarding</a>
          <a href="#" class="text-white/60 text-base font-medium hover:text-white transition-colors">Contact Us</a>
        </div>
      </div>

      <!-- Col 3: Subscribe -->
      <div>
        <h4 class="font-black text-lg mb-8">Subscribe</h4>
        <div class="relative mb-6">
          <input type="email" placeholder="enter your e-mail"
            class="w-full bg-white/10 text-white placeholder-white/40 px-5 py-4 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-[#ff734d] transition-all" />
          <button
            class="absolute right-2 top-2 bottom-2 bg-[#ff734d] text-white px-4 rounded-lg hover:bg-orange-500 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
              stroke="currentColor" class="w-5 h-5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </button>
        </div>
        <p class="text-white/60 text-base font-medium mb-6">Ahmed.eweiis@gmail</p>
        <p class="text-white/40 text-base italic">Owner <span class="font-bold not-italic text-white/60">Ahmed
            Eweis</span></p>
      </div>

    </div>

    <!-- Bottom Bar -->
    <div class="border-t border-white/10">
      <div class="max-w-[1400px] mx-auto px-8 lg:px-16 py-5 text-center">
        <p class="text-white/40 text-sm">@2025 Mawcare.Com All Right Reserves</p>
      </div>
    </div>

  </footer>
</template>

<script setup>
</script>

<style scoped></style>
