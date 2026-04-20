<template>
  <section id="wellness"
    class="max-w-[1400px] mx-auto px-8 lg:px-16 py-12 bg-[#f0f1f3] relative overflow-hidden rounded-[4rem] my-10">
    <!-- Background Squiggles -->
    <svg class="absolute right-0 top-0 w-64 h-64 text-[#ff734d] opacity-40 -z-0 pointer-events-none"
      viewBox="0 0 100 100">
      <path d="M50 0 Q 75 25, 50 50 T 50 100" stroke="currentColor" stroke-width="2" fill="none" />
    </svg>
    <svg class="absolute bottom-0 right-1/4 w-96 h-48 text-[#d4e4bc] opacity-60 -z-0 pointer-events-none"
      viewBox="0 0 200 100">
      <path d="M0 80 Q 50 20, 100 80 T 200 80" stroke="currentColor" stroke-width="4" fill="none" />
    </svg>
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
      <!-- Left Content -->
      <div class="flex flex-col items-start gap-8">
        <div>
          <h2 class="text-6xl font-black text-[#1c1e27] leading-[0.95] mb-6">
            The Perfection Of<br />Groomed Cats
          </h2>
          <p class="text-[#495166] text-xl font-medium leading-relaxed max-w-[380px]">
            at maw care, we take pride in pampering and grooming every cat to their finest.
          </p>
        </div>
        <div class="flex flex-col gap-8">
          <h3 class="text-2xl font-black text-[#1c1e27]">Key Features</h3>
          <ul class="flex flex-col gap-6">
            <li class="flex gap-4 items-start group">
              <div class="w-4 h-4 rounded-full bg-[#ff734d] mt-2 group-hover:scale-125 transition-transform"></div>
              <div>
                <h4 class="text-lg font-black text-[#1c1e27]">comprehensive health checkups:</h4>
                <p class="text-[#495166] text-base font-medium max-w-[340px]">
                  regular screenings for signs of illness or discomfort
                </p>
              </div>
            </li>
            <li class="flex gap-4 items-start group">
              <div class="w-4 h-4 rounded-full bg-[#ff734d] mt-2 group-hover:scale-125 transition-transform"></div>
              <div>
                <h4 class="text-lg font-black text-[#1c1e27]">dietary guidance:</h4>
                <p class="text-[#495166] text-base font-medium max-w-[340px]">
                  advice on the best nutrition for your cat's age, size, and breed.
                </p>
              </div>
            </li>
            <li class="flex gap-4 items-start group">
              <div class="w-4 h-4 rounded-full bg-[#ff734d] mt-2 group-hover:scale-125 transition-transform"></div>
              <div>
                <h4 class="text-lg font-black text-[#1c1e27]">vaccinations & preventive care:</h4>
                <p class="text-[#495166] text-base font-medium max-w-[340px]">
                  ensuring your cat stays up-to-date with essential vaccinations.
                </p>
              </div>
            </li>
          </ul>
        </div>
        <button
          class="bg-[#ff734d] text-white px-10 py-5 rounded-full font-black text-xl hover:scale-105 transition-transform shadow-xl shadow-orange-200 mt-4">
          Book Consultation
        </button>
      </div>
      <!-- Right Images -->
<div class="order-2 lg:order-1 relative flex flex-col lg:flex-row items-center justify-center h-auto lg:h-[600px] gap-6">
  <!-- First Card (Team) -->
  <div
    class="w-full lg:w-[300px] h-[300px] lg:h-[450px] bg-white rounded-[2rem] lg:rounded-[3rem] overflow-hidden shadow-2xl relative z-10 lg:-translate-x-12 lg:mt-10">
    <img src="/wellness_team.png" alt="Vet Team" class="w-full h-full object-cover" />
  </div>
  <!-- Second Card (Nurse) -->
  <div
    class="w-full lg:w-[300px] h-[300px] lg:h-[450px] bg-white rounded-[2rem] lg:rounded-[3rem] overflow-hidden shadow-2xl relative z-20 lg:translate-x-12 lg:-translate-y-12">
    <img src="/wellness_nurse.png" alt="Nurse with Cat" class="w-full h-full object-cover" />
  </div>
  <!-- Background Shape -->
  <svg class="hidden lg:block absolute -right-20 bottom-10 w-48 h-48 text-[#ff734d] opacity-30 z-0" viewBox="0 0 100 100">
    <path d="M0 50 Q 25 75, 50 50 T 100 50" stroke="currentColor" stroke-width="4" fill="none" />
  </svg>
</div>
    </div>
  </section>
</template>
<script setup>
</script>
<style scoped></style>