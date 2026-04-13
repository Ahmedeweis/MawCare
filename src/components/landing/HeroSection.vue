<template>
  <section id="home"
    class="w-full px-6 md:px-12 lg:px-20 pt-24 pb-12 lg:pt-28 lg:pb-20 relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-transparent">

    <div
      class="grid grid-cols-1 lg:grid-cols-[1.1fr_1.8fr_1.1fr] gap-8 lg:gap-16 items-center w-full max-w-[1600px] mx-auto z-10">

      <!-- LEFT COLUMN: The Headline & Hook -->
      <div class="flex flex-col items-start lg:text-left text-center lg:items-start order-1">
        <h1
          class="hero-title w-full text-center md:text-left font-black text-[#1c1e27] leading-[0.9] tracking-tighter mb-6 md:mb-8">
          Maw <span class="hidden md:inline">&nbsp;</span><br class="hidden md:block" /> Care
        </h1>
        <p
          class="text-[#495166] text-[1.15rem] md:text-[1.5rem] font-medium leading-tight mb-8 md:mb-12 max-w-[320px] mx-auto lg:mx-0">
          Gentle, expert care for your feline friend.
        </p>

        <button
          class="hidden md:inline-block bg-white text-[#1c1e27] px-8 py-4 md:px-10 md:py-5 rounded-full font-black text-base md:text-lg shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-500 whitespace-nowrap mx-auto lg:mx-0 min-h-[56px] md:min-h-[60px]">
          Get Started!
        </button>

        <!-- Rating Cluster -->
        <div class="mt-8 md:mt-16 lg:mt-24 hidden md:flex items-center gap-4 md:gap-6 mx-auto lg:mx-0">
          <div
            class="w-14 h-14 md:w-16 md:h-16 bg-[#ff734d] rounded-2xl flex items-center justify-center text-white shrink-0 shadow-[0_20px_40px_rgba(255,115,77,0.3)]">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
              class="w-8 h-8 md:w-10 md:h-10">
              <path
                d="M12 21.5c-4 0-6.5-2.5-7-6.5-.2-2 .5-4 2-5 1.7-1.3 4.3-.8 5 0 .7-.8 3.3-1.3 5 0 1.5 1 2.2 3 2 5-.5 4-3 6.5-7 6.5zM7.5 7C6.1 7 5 5.9 5 4.5S6.1 2 7.5 2 10 3.1 10 4.5 8.9 7 7.5 7zm9 0C15.1 7 14 5.9 14 4.5S15.1 2 16.5 2 19 3.1 19 4.5 17.9 7 16.5 7zM4 12c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm16 0c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
            </svg>
          </div>
          <div class="text-[#495166] font-black leading-[1.1] tracking-wide uppercase text-xs md:text-base">
            <p>5-Star Ratings</p>
            <p>Across Platforms</p>
          </div>
        </div>
      </div>

      <!-- CENTER COLUMN: Visual Centerpiece (Hero Image) -->
      <!-- Visible on all screens, centered properly -->
      <div class="relative flex justify-center items-center py-8 lg:py-0 order-2 lg:order-2 group">
        <!-- Squircle Backdrop -->
        <div
          class="absolute w-[80%] md:w-[70%] lg:w-[85%] aspect-[1/1.2] bg-white/40 backdrop-blur-2xl rounded-[4rem] md:rounded-[5rem] shadow-[0_40px_100px_rgba(0,0,0,0.05)] border border-white/60 z-0">
          <!-- Decorative SVG -->
          <svg
            class="absolute -right-8 md:-right-12 top-12 w-24 md:w-48 h-24 md:h-48 opacity-40 group-hover:rotate-12 transition-transform duration-1000"
            viewBox="0 0 100 100" fill="none">
            <path d="M10 50 Q 25 20, 50 50 T 90 50" stroke="#ff734d" stroke-width="3" stroke-linecap="round"
              fill="none" />
            <path d="M10 70 Q 25 40, 50 70 T 90 70" stroke="#d4e4bc" stroke-width="3" stroke-linecap="round"
              fill="none" />
          </svg>
        </div>

        <div class="relative z-10 w-full flex justify-center scale-100 lg:scale-110">
          <img src="/cat.png" alt="MawCare Hero Cat"
            class="w-[70%] md:w-[70%] lg:w-full max-w-[650px] object-contain drop-shadow-[0_45px_65px_rgba(0,0,0,0.15)] mix-blend-multiply transition-transform duration-700 hover:scale-105" />
        </div>
      </div>

      <!-- RIGHT COLUMN: Community & Stats -->
      <div
        class="flex flex-col justify-between items-center lg:items-end gap-12 lg:gap-0 order-3 lg:order-3 self-stretch">
        <!-- Community Badge -->
        <div class="relative mt-8 md:mt-8 lg:mt-32 w-full max-w-[320px] md:max-w-none mx-auto lg:mx-0">
          <div
            class="absolute -left-2 md:-left-16 -top-6 md:-top-6 w-[80px] h-[80px] md:w-[100px] md:h-[100px] bg-white/90 backdrop-blur-md rounded-full shadow-2xl flex flex-col items-center justify-center z-30 border-4 border-white transform hover:scale-110 transition-transform duration-300">
            <img src="/avatars.png" class="w-10 h-5 md:w-14 md:h-7 object-cover rounded-full mix-blend-multiply mb-1"
              alt="Community" />
            <span
              class="text-[#ff734d] font-black text-[9px] md:text-[10px] absolute right-2 top-2 bg-orange-50 px-1.5 py-0.5 rounded-full shadow-sm">8k+</span>
            <span class="font-black text-[#1c1e27] text-[10px] md:text-[11px] uppercase tracking-tighter">Join Us</span>
          </div>
          <div
            class="overflow-hidden rounded-[2rem] md:rounded-[3rem] shadow-[0_30px_70px_rgba(0,0,0,0.1)] border border-gray-100">
            <img src="/woman.png" alt="Happy Cat Owner"
              class="w-full h-auto max-h-[260px] md:max-h-none md:h-[350px] object-cover transition-transform duration-700 hover:scale-110" />
          </div>
        </div>

        <!-- Trust Stats -->
        <div class="text-center lg:text-right w-full lg:w-auto mt-8 md:mt-12 mb-6 md:mb-8">
          <p
            class="text-[#495166] font-black text-[10px] md:text-base uppercase tracking-[0.2em] mb-2 md:mb-3 opacity-60">
            Trusted By Cat Owners
          </p>
          <p class="stats-number text-[#1c1e27] font-black tracking-tighter leading-none">
            13k+
          </p>
        </div>
      </div>

    </div>

    <!-- Background Sophistication -->
    <div class="absolute top-0 right-0 w-[40%] h-[60%] bg-[#ff734d]/5 rounded-full blur-[150px] -z-0"></div>
    <div class="absolute bottom-0 left-0 w-[40%] h-[60%] bg-[#d4e4bc]/10 rounded-full blur-[150px] -z-0"></div>

  </section>
</template>

<script setup>
</script>

<style scoped>
.hero-title {
  font-size: clamp(2.5rem, 10vw, 6.5rem);
}

.stats-number {
  font-size: clamp(3.5rem, 12vw, 8rem);
}
</style>
