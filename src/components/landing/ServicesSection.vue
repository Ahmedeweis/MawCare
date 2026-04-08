<template>
  <section class=" mx-auto px-8 lg:px-16 py-20 bg-white">
    <!-- TOP CARDS ROW -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
      <!-- Card 1: How To Care Cats -->
      <div
        class="bg-[#f0f1f3] rounded-[2.5rem] p-10 flex flex-col justify-between overflow-hidden relative group h-[280px]">
        <div class="relative z-10">
          <h3 class="text-3xl font-bold text-[#1c1e27] max-w-[150px] leading-[1.1] mb-6">
            How To<br />Care Cats
          </h3>
          <a href="#"
            class="text-[#1c1e27] font-bold underline underline-offset-8 decoration-1 hover:decoration-2 transition-all">
            read article
          </a>
        </div>
        <img src="/service_cat_1.png" alt="Kitten in hands"
          class="absolute right-0 bottom-0 h-full w-full object-cover opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none" />
      </div>

      <!-- Card 2: Adopt A Cat Today -->
      <div class="bg-[#1c1e27] rounded-[2.5rem] p-10 flex flex-col justify-between overflow-hidden relative h-[280px]">
        <div class="relative z-10">
          <h3 class="text-3xl font-bold text-white max-w-[150px] leading-[1.1] mb-6">
            Adopt A<br />Cat Today
          </h3>
          <a href="#"
            class="text-white/80 font-bold underline underline-offset-8 decoration-1 hover:text-white transition-all">
            learn more
          </a>
        </div>
        <!-- Wavy Lines SVG -->
        <svg class="absolute right-0 bottom-10 w-48 h-24 opacity-60 pointer-events-none" viewBox="0 0 100 50">
          <path d="M10 40 Q 25 10, 40 40 T 70 40 T 100 40" stroke="#ff734d" stroke-width="3" fill="none" />
          <path d="M5 45 Q 20 15, 35 45 T 65 45 T 95 45" stroke="#f0f1f3" stroke-width="3" fill="none" opacity="0.4" />
        </svg>
      </div>

      <!-- Card 3: Luxury Boarding -->
      <div class="bg-[#d4e4bc] rounded-[2.5rem] p-10 flex flex-col justify-between overflow-hidden relative h-[280px]">
        <div class="relative z-10">
          <h3 class="text-3xl font-bold text-[#1c1e27] max-w-[150px] leading-[1.1] mb-6">
            Luxury<br />Boarding
          </h3>
          <a href="#"
            class="text-[#1c1e27] font-bold underline underline-offset-8 decoration-1 hover:decoration-2 transition-all">
            book a stay
          </a>
        </div>
        <img src="/service_cat_2.png" alt="Cat peeking"
          class="absolute right-0 bottom-0 h-full w-full object-cover opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none" />
      </div>
    </div>

    <!-- BOTTOM SECTION -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-16 items-center">
      <!-- Left Column: Info -->
      <div class="flex flex-col gap-12 text-left">
        <div>
          <h4 class="text-2xl font-black text-[#1c1e27] mb-4">Cats Make Life Better</h4>
          <p class="text-[#495166] text-lg leading-relaxed max-w-[320px]">
            cats are more than just adorable companions; they bring incredible benefits to our lives
          </p>
        </div>
        <div>
          <h4 class="text-2xl font-black text-[#1c1e27] mb-4">Relaxation & Stress Relief</h4>
          <p class="text-[#495166] text-lg leading-relaxed max-w-[320px]">
            the sound of a cat's purr can reduce stress levels and promote relaxation
          </p>
        </div>
        <a href="#"
          class="text-[#ff734d] font-bold underline underline-offset-8 decoration-2 hover:opacity-80 transition-all mt-4">
          discover more benefits
        </a>
      </div>

      <!-- Center Column: Image -->
      <div class="flex justify-center relative w-full">
        <div class="w-full aspect-[3/4] rounded-[2rem] overflow-hidden border-[15px] border-white shadow-2xl">
          <img src="/service_cat_center.png" alt="White kitten with yarn" class="w-full h-full object-cover" />
        </div>
      </div>

      <!-- Right Column: Feedback & Extra Image -->
      <div class="flex flex-col gap-10">
        <div>
          <p class="text-[#1c1e27] text-lg font-bold leading-snug">
            <span class="text-[#ff734d]">10 years</span> of experience, a decade of providing unparalleled care for cats
          </p>
        </div>

        <button
          class="bg-[#ff734d] text-white px-10 py-5 rounded-full font-black text-xl w-fit hover:scale-105 transition-transform shadow-xl shadow-orange-200">
          Learn More
        </button>

        <div class="mt-4 rounded-[4rem] overflow-hidden group h-[220px]">
          <img src="/service_cat_bottom.png" alt="Sleeping cat"
            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>

<style scoped></style>
