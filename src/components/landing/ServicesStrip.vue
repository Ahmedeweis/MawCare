<template>
  <section class="px-8 py-12 bg-[#F5F5F5]">
    <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">

      <!-- Card 1: How to Care -->
      <div class="bg-[#EAEAEA] rounded-3xl p-6 flex items-center justify-between relative overflow-hidden h-40">
        <div class="z-10">
          <h3 class="font-bold text-lg text-slate-900 leading-tight mb-2">How to<br/>Care Cats</h3>
          <a href="#" class="text-xs text-slate-500 hover:text-slate-900">Read More</a>
        </div>
        <div class="w-24 h-24 bg-gray-300 rounded-full overflow-hidden border-2 border-white">
             <img src="https://placehold.co/200x200/cbd5e1/1e293b?text=Hands" alt="Care" class="w-full h-full object-cover" />
        </div>
      </div>

      <!-- Card 2: Adopt -->
      <div class="bg-[#1A1A1A] rounded-3xl p-6 flex items-center justify-between relative overflow-hidden h-40 text-white">
        <div class="z-10">
          <h3 class="font-bold text-lg leading-tight mb-2">Adopt A<br/>Cat Today</h3>
          <a href="#" class="text-xs text-gray-400 hover:text-white">View More</a>
        </div>
        <!-- Decorative Squiggle -->
        <svg class="absolute right-0 bottom-0 w-32 h-32 text-orange-400 opacity-50" viewBox="0 0 100 100" fill="none" stroke="currentColor">
            <path d="M0 50 Q 25 25, 50 50 T 100 50" stroke-width="2" />
        </svg>
      </div>

      <!-- Card 3: Luxury Boarding -->
      <div class="bg-[#D8E5D3] rounded-3xl p-6 flex items-center justify-between relative overflow-hidden h-40">
        <div class="z-10">
          <h3 class="font-bold text-lg text-slate-900 leading-tight mb-2">Luxury<br/>Boarding</h3>
          <a href="#" class="text-xs text-slate-500 hover:text-slate-900">Read More</a>
        </div>
        <div class="w-24 h-24 bg-gray-300 rounded-full overflow-hidden border-2 border-white">
             <img src="https://placehold.co/200x200/a3e635/1e293b?text=Cat" alt="Boarding" class="w-full h-full object-cover" />
        </div>
      </div>

    </div>
  </section>
</template>
