<template>
  <section class="px-8 py-16 bg-[#F5F5F5]">
    <div class="max-w-7xl mx-auto">

      <div class="flex justify-between items-end mb-12">
        <h2 class="text-3xl font-bold text-slate-900">Healthy Cat Food<br/>Options</h2>
        <p class="text-xs text-slate-500 max-w-xs text-right hidden md:block">
            Discover our premium selection of healthy and nutritious cat food.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <!-- Card 1 -->
        <div class="bg-[#1A1A1A] rounded-3xl p-4 text-white flex flex-col justify-between h-64 group cursor-pointer">
            <div class="flex justify-between items-start">
                <div>
                    <h3 class="font-bold text-lg">Dry Food</h3>
                    <p class="text-xs text-gray-400">(Adult)</p>
                </div>
                <div class="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                </div>
            </div>
            <div class="self-center w-32 h-32">
                <img src="https://placehold.co/200x200/333/fff?text=Dry+Food" alt="Dry Food" class="w-full h-full object-contain" />
            </div>
            <p class="text-xs font-bold text-orange-400">Shop Now</p>
        </div>

        <!-- Card 2 -->
        <div class="bg-[#FF9F43] rounded-3xl p-4 text-white flex flex-col justify-between h-64 group cursor-pointer">
            <div class="flex justify-between items-start">
                <div>
                    <h3 class="font-bold text-lg">Wet Food</h3>
                    <p class="text-xs text-white/80">(Kitten)</p>
                </div>
                <div class="w-8 h-8 rounded-full border border-white/40 flex items-center justify-center group-hover:bg-white group-hover:text-orange-500 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                </div>
            </div>
            <div class="self-center w-32 h-32">
                <img src="https://placehold.co/200x200/fb923c/fff?text=Wet+Food" alt="Wet Food" class="w-full h-full object-contain" />
            </div>
            <p class="text-xs font-bold text-white">Shop Now</p>
        </div>

        <!-- Card 3 -->
        <div class="bg-[#1A1A1A] rounded-3xl p-4 text-white flex flex-col justify-between h-64 group cursor-pointer">
            <div class="flex justify-between items-start">
                <div>
                    <h3 class="font-bold text-lg">Organic</h3>
                    <p class="text-xs text-gray-400">Natural Food</p>
                </div>
                <div class="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                </div>
            </div>
            <div class="self-center w-32 h-32">
                <img src="https://placehold.co/200x200/333/fff?text=Organic" alt="Organic" class="w-full h-full object-contain" />
            </div>
            <p class="text-xs font-bold text-orange-400">Shop Now</p>
        </div>

        <!-- Card 4 -->
        <div class="bg-[#FF9F43] rounded-3xl p-4 text-white flex flex-col justify-between h-64 group cursor-pointer">
            <div class="flex justify-between items-start">
                <div>
                    <h3 class="font-bold text-lg">Treats</h3>
                    <p class="text-xs text-white/80">Flavors</p>
                </div>
                <div class="w-8 h-8 rounded-full border border-white/40 flex items-center justify-center group-hover:bg-white group-hover:text-orange-500 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                </div>
            </div>
            <div class="self-center w-32 h-32">
                <img src="https://placehold.co/200x200/fb923c/fff?text=Treats" alt="Treats" class="w-full h-full object-contain" />
            </div>
            <p class="text-xs font-bold text-white">Shop Now</p>
        </div>

      </div>

      <div class="mt-8 text-center md:text-right">
        <a href="#" class="text-orange-500 text-sm font-bold hover:underline">EXPLORE ALL CATEGORIES</a>
      </div>

    </div>
  </section>
</template>
