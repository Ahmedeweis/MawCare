<template>
  <section id="training" class="max-w-[1400px] mx-auto px-8 lg:px-16 py-24 bg-[#F5F5F5] relative overflow-hidden">

    <!-- Background squiggly lines (top-left & bottom-right) -->
    <svg class="absolute left-0 top-8 w-24 h-24 text-[#1c1e27] opacity-20 pointer-events-none" viewBox="0 0 100 100">
      <path d="M80 10 Q 50 30, 60 60 T 20 90" stroke="currentColor" stroke-width="3" fill="none" />
    </svg>
    <svg class="absolute right-10 bottom-10 w-32 h-32 text-[#1c1e27] opacity-10 pointer-events-none" viewBox="0 0 100 100">
      <path d="M10 80 Q 40 50, 50 20 T 90 10" stroke="currentColor" stroke-width="3" fill="none" />
    </svg>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">

      <!-- LEFT: Two cards layout matching Wellness style -->
      <div class="relative flex flex-col lg:block items-center justify-center lg:h-[600px] gap-8 lg:gap-0 w-full mb-10 lg:mb-0">
        <!-- First Card -->
        <div class="w-full lg:w-[300px] h-[300px] sm:h-[400px] lg:h-[450px] bg-white rounded-[3rem] overflow-hidden shadow-2xl relative z-10 lg:-translate-x-12 lg:mt-10">
          <img src="/training_woman_cat.png" alt="Woman with Cat" class="w-full h-full object-cover" />
        </div>
        <!-- Second Card -->
        <div class="w-full lg:w-[300px] h-[300px] sm:h-[400px] lg:h-[450px] bg-white rounded-[3rem] overflow-hidden shadow-2xl relative z-20 lg:translate-x-12 lg:-translate-y-12">
          <img src="/training_vet_cat.png" alt="Cat Training" class="w-full h-full object-cover" />
        </div>
        <!-- Background Squiggle (Hidden on mobile to keep layout clean) -->
        <svg class="hidden lg:block absolute -right-20 bottom-10 w-48 h-48 text-[#ff734d] opacity-30 z-0" viewBox="0 0 100 100">
          <path d="M0 50 Q 25 75, 50 50 T 100 50" stroke="currentColor" stroke-width="4" fill="none" />
        </svg>
      </div>

      <!-- RIGHT: Content -->
      <div class="flex flex-col items-start gap-8">
        <div>
          <h2 class="text-3xl md:text-5xl lg:text-6xl font-black text-[#1c1e27] leading-[0.95] mb-4 md:mb-6">
            Behavior Training
          </h2>
          <p class="text-[#495166] text-xl font-medium leading-relaxed max-w-[400px]">
            understanding your cat's behavior with expert training
          </p>
        </div>

        <div class="flex flex-col gap-8 w-full">
          <h3 class="text-2xl font-black text-[#1c1e27]">Key Features</h3>

          <ul class="flex flex-col gap-6">
            <li class="flex gap-4 items-start group">
              <div class="w-4 h-4 rounded-full bg-[#ff734d] mt-1.5 shrink-0 group-hover:scale-125 transition-transform"></div>
              <div>
                <h4 class="text-lg font-black text-[#1c1e27]">behavior assessment:</h4>
                <p class="text-[#495166] text-base font-medium max-w-[360px]">
                  one-on-one evaluations to understand your cat's needs.
                </p>
              </div>
            </li>

            <li class="flex gap-4 items-start group">
              <div class="w-4 h-4 rounded-full bg-[#ff734d] mt-1.5 shrink-0 group-hover:scale-125 transition-transform"></div>
              <div>
                <h4 class="text-lg font-black text-[#1c1e27]">custom training plans:</h4>
                <p class="text-[#495166] text-base font-medium max-w-[360px]">
                  solutions for issues like litter box problems, scratching, or aggression.
                </p>
              </div>
            </li>

            <li class="flex gap-4 items-start group">
              <div class="w-4 h-4 rounded-full bg-[#ff734d] mt-1.5 shrink-0 group-hover:scale-125 transition-transform"></div>
              <div>
                <h4 class="text-lg font-black text-[#1c1e27]">ongoing support:</h4>
                <p class="text-[#495166] text-base font-medium max-w-[360px]">
                  continuous guidance to ensure long-term results and a happy, healthy relationship.
                </p>
              </div>
            </li>
          </ul>
        </div>

        <button class="bg-[#ff734d] text-white px-10 py-5 rounded-full font-black text-xl hover:scale-105 transition-transform shadow-xl shadow-orange-200 mt-2">
          Get Training
        </button>
      </div>

    </div>
  </section>
</template>

<script setup>
</script>

<style scoped></style>
