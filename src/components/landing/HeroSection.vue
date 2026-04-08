<template>
  <section
    class="w-full px-8 lg:px-16 pb-24 relative flex flex-col lg:flex-row items-center justify-between min-h-screen overflow-hidden bg-transparent">

    <!-- LEFT COLUMN -->
    <div class="lg:w-[30%] flex flex-col items-start z-20 self-stretch justify-between">
      <div class="pt-24">
        <h1 style="font-size: 80px;"
          class=" leading-[0.95] font-black text-[#1c1e27] tracking-tighter mb-6 relative z-10">
          Maw<br />Care
        </h1>
        <p class="text-[#495166] text-[1.4rem] font-medium leading-snug mb-10 max-w-[280px]">
          Gentle, expert care for your feline friend
        </p>

        <button
          class="bg-white text-[#1c1e27] px-8 py-4 rounded-full font-extrabold text-lg shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-0.5 transition-all duration-300 mb-20 whitespace-nowrap">
          Get Started!
        </button>
      </div>

      <div class="w-full pt-24">
        <!-- Rating Badge -->
        <div class="flex items-start gap-5 mb-6">
          <div
            class="w-16 h-16 bg-[#ff734d] rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg">
            <!-- Paw Icon -> Solid White Paw -->
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-10 h-10">
              <path
                d="M12 21.5c-4 0-6.5-2.5-7-6.5-.2-2 .5-4 2-5 1.7-1.3 4.3-.8 5 0 .7-.8 3.3-1.3 5 0 1.5 1 2.2 3 2 5-.5 4-3 6.5-7 6.5zM7.5 7C6.1 7 5 5.9 5 4.5S6.1 2 7.5 2 10 3.1 10 4.5 8.9 7 7.5 7zm9 0C15.1 7 14 5.9 14 4.5S15.1 2 16.5 2 19 3.1 19 4.5 17.9 7 16.5 7zM4 12c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm16 0c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
            </svg>
          </div>
          <div style="font-size: 16px;"
            class="flex flex-col text-[#495166]  font-black leading-[1.1] tracking-wide uppercase">
            <p>5-Star</p>
            <p>Ratings</p>
            <p>Across</p>
            <p>Platforms</p>
          </div>
        </div>
        <a href="#"
          class="text-sm mt-12 font-bold text-[#495166] underline underline-offset-4 decoration-2 hover:text-[#1c1e27] transition-colors inline-block mb-4">
          Check Out All Google Reviews
        </a>
      </div>
    </div>

    <!-- CENTER COLUMN (CAT) -->
    <div class="hidden lg:flex lg:w-[45%] relative justify-center items-center h-full z-10 pt-10">
      <!-- White Squircle Background shape -->
      <div
        class="absolute w-[80%] aspect-[3.8/4.5] bg-white/70 backdrop-blur-3xl rounded-[4rem] shadow-2xl border border-white/40 z-0">
        <!-- Squiggly Lines SVG -->
        <svg class="absolute -right-16 top-10 w-40 h-40 opacity-80 pointer-events-none" viewBox="0 0 100 100"
          fill="none">
          <path d="M10 50 Q 25 20, 50 50 T 90 50" stroke="#ff734d" stroke-width="4" stroke-linecap="round"
            fill="none" />
          <path d="M10 70 Q 25 40, 50 70 T 90 70" stroke="#a3b18a" stroke-width="4" stroke-linecap="round"
            fill="none" />
        </svg>
      </div>

      <!-- Generated Cat Image with blend mode -->
      <div class="relative z-10 w-full flex justify-center mt-[-10%] scale-110">
        <img src="/cat.png" alt="Cat playing with ball"
          class="w-full max-w-[600px] pt-[50px] h-auto object-contain drop-shadow-2xl mix-blend-multiply" />
      </div>
    </div>

    <!-- RIGHT COLUMN (Woman & Stats) -->
    <div class="lg:w-[25%] flex flex-col justify-between items-end relative z-20 self-stretch">
      <!-- Woman Photo Card -->
      <div class="relative rounded-t-full bg-transparent mt-40">
        <!-- The avatar group floating badge -->
        <div
          class="absolute -left-12 -top-4 w-[85px] h-[85px] bg-gradient-to-br from-white to-gray-50 rounded-full shadow-xl flex flex-col items-center justify-center z-30 border-4 border-white/50 backdrop-blur-sm">
          <img src="/avatars.png" class="w-12 h-6 object-cover rounded-full mix-blend-multiply mb-0.5" alt="Avatars" />
          <span
            class="text-[#ff734d] font-black text-sm absolute right-1 top-1 bg-white/80 px-1 rounded-sm text-[9px]">8k+</span>
          <span class="font-extrabold text-[#1c1e27] text-xs tracking-tight">Join Us</span>
        </div>

        <!-- Woman Photo -->
        <img src="/woman.png" alt="Happy woman with cat" class="h-[320px] object-cover shadow-2xl mix-blend-normal" />
      </div>

      <!-- Bottom Right Text -->
      <div class="text-left" dir="rtl">
        <p class="text-[#495166] font-bold text-lg leading-tight tracking-wide mb-1">
          Trusted By Cat<br />Owners
        </p>
        <p class="text-[#1c1e27] text-7xl font-black tracking-tighter">
          13k+
        </p>
      </div>
    </div>

  </section>
</template>

<script setup>
</script>
