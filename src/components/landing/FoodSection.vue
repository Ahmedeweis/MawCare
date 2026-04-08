<template>
  <section id="food" class="max-w-[1400px] mx-auto px-8 lg:px-16 pt-6 pb-16 bg-[#F5F5F5]">

    <!-- Header -->
    <div class="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-4">
      <h2 class="text-5xl font-black text-[#1c1e27] leading-[0.95]">
        Healthy Cat Food<br />Options
      </h2>
      <p class="text-[#495166] text-lg max-w-xs leading-snug">
        every cat has unique dietary needs, and at maw care, we've got them covered!
      </p>
    </div>

    <!-- Top Row: 3 Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">

      <!-- Card 1: Dry Food -->
      <div
        class="bg-[#1c1e27] rounded-[2.5rem] p-8 flex flex-col items-start justify-center overflow-hidden relative h-[280px] group cursor-pointer hover:shadow-2xl transition-all duration-300">
        <div class="z-10">
          <h3 class="text-white text-2xl font-bold leading-snug mb-1">Dry Food<br /><span
              class="font-normal">(Kibble)</span></h3>
          <p class="text-[#ff734d] font-black text-lg mt-4">$40.00</p>
          <a href="#" class="text-white/60 text-sm underline hover:text-white transition-colors">Buy Product</a>
        </div>
        <img src="/food_dry_kibble.png" alt="Dry Kibble Food"
          class="absolute -right-4 -bottom-4 h-[110%] w-[60%] object-contain opacity-100 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-700 pointer-events-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]" />
      </div>

      <!-- Card 2: Wet Food -->
      <div
        class="bg-[#e8e9eb] rounded-[2.5rem] p-8 flex flex-col items-start justify-center overflow-hidden relative h-[280px] group cursor-pointer hover:shadow-2xl transition-all duration-300">
        <div class="z-10">
          <h3 class="text-[#1c1e27] text-2xl font-bold leading-snug mb-1">Wet Food<br /><span
              class="font-normal">(Canned)</span></h3>
          <p class="text-[#ff734d] font-black text-lg mt-4">$80.00</p>
          <a href="#" class="text-[#495166] text-sm underline hover:text-[#1c1e27] transition-colors">Buy Product</a>
        </div>
        <img src="/food_wet_canned.png" alt="Wet Canned Food"
          class="absolute -right-4 -bottom-4 h-[110%] w-[60%] object-contain opacity-100 group-hover:scale-110 group-hover:rotate-3 transition-all duration-700 pointer-events-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.15)]" />
      </div>

      <!-- Card 3: Raw Freeze Dried -->
      <div
        class="bg-[#1c1e27] rounded-[2.5rem] p-8 flex flex-col items-start justify-center overflow-hidden relative h-[280px] group cursor-pointer hover:shadow-2xl transition-all duration-300">
        <div class="z-10">
          <h3 class="text-white text-2xl font-bold leading-snug mb-1">Raw Food<br /><span class="font-normal">Freeze
              Dried</span></h3>
          <p class="text-[#ff734d] font-black text-lg mt-4">$90.00</p>
          <a href="#" class="text-white/60 text-sm underline hover:text-white transition-colors">Buy Product</a>
        </div>
        <img src="/food_raw_freeze.png" alt="Raw Freeze Dried Food"
          class="absolute -right-4 -bottom-4 h-[110%] w-[60%] object-contain opacity-100 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-700 pointer-events-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]" />
      </div>

    </div>

    <!-- Bottom Row: 2 Cards + Link -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">

      <!-- Card 4: Organic Food -->
      <div
        class="bg-[#e8e9eb] rounded-[2.5rem] p-8 flex flex-col items-start justify-center overflow-hidden relative h-[260px] group cursor-pointer hover:shadow-2xl transition-all duration-300">
        <div class="z-10">
          <h3 class="text-[#1c1e27] text-2xl font-bold leading-snug mb-1">Organic &<br />Natural Food</h3>
          <p class="text-[#ff734d] font-black text-lg mt-4">$110.00</p>
          <a href="#" class="text-[#495166] text-sm underline hover:text-[#1c1e27] transition-colors">Buy Product</a>
        </div>
        <img src="/food_organic.png" alt="Organic Natural Food"
          class="absolute -right-4 -bottom-4 h-[110%] w-[60%] object-contain opacity-100 group-hover:scale-110 group-hover:rotate-3 transition-all duration-700 pointer-events-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.15)]" />
      </div>

      <!-- Card 5: Kitten Food -->
      <div
        class="bg-[#1c1e27] rounded-[2.5rem] p-8 flex flex-col items-start justify-center overflow-hidden relative h-[260px] group cursor-pointer hover:shadow-2xl transition-all duration-300">
        <div class="z-10">
          <h3 class="text-white text-2xl font-bold leading-snug mb-1">Kitten-<br />Specific Food</h3>
          <p class="text-[#ff734d] font-black text-lg mt-4">$40.00</p>
          <a href="#" class="text-white/60 text-sm underline hover:text-white transition-colors">Buy Product</a>
        </div>
        <img src="/food_kitten.png" alt="Kitten Specific Food"
          class="absolute -right-4 -bottom-4 h-[110%] w-[60%] object-contain opacity-100 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-700 pointer-events-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]" />
      </div>

      <!-- Discover Link -->
      <div class="flex items-center justify-center">
        <router-link to="/food"
          class="text-[#ff734d] font-bold text-lg underline underline-offset-8 decoration-2 hover:opacity-70 transition-opacity whitespace-nowrap">
          discover more products
        </router-link>
      </div>

    </div>

  </section>
</template>

<script setup>
</script>

<style scoped></style>
