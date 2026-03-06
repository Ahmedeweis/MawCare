<template>
  <section class="px-8 py-16 bg-[#F5F5F5]">
    <div class="max-w-7xl mx-auto text-center">

      <div class="flex justify-between items-end mb-12 text-left">
        <h2 class="text-3xl font-bold text-slate-900">The Perfection Of<br/>Groomed Cats</h2>
        <p class="text-xs text-slate-500 max-w-xs text-right hidden md:block">
            We take pride in our grooming services, ensuring your cat looks and feels their best.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">

        <!-- Item 1 -->
        <div class="group cursor-pointer">
            <div class="rounded-3xl overflow-hidden h-64 mb-4 shadow-md">
                <img src="https://placehold.co/400x300/fb923c/fff?text=Fluffy+Cat" alt="Fluffy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <h3 class="font-bold text-slate-900">Fluffy Felines</h3>
            <p class="text-xs text-slate-500">Soft and cuddly companions.</p>
        </div>

        <!-- Item 2 -->
        <div class="group cursor-pointer">
            <div class="rounded-3xl overflow-hidden h-64 mb-4 shadow-md">
                <img src="https://placehold.co/400x300/fed7aa/1e293b?text=Royal+Cat" alt="Royal" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <h3 class="font-bold text-slate-900">Royal Cats</h3>
            <p class="text-xs text-slate-500">Majestic and elegant breeds.</p>
        </div>

        <!-- Item 3 -->
        <div class="group cursor-pointer">
            <div class="rounded-3xl overflow-hidden h-64 mb-4 shadow-md">
                <img src="https://placehold.co/400x300/f1f5f9/1e293b?text=Ragdoll" alt="Ragdoll" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <h3 class="font-bold text-slate-900">Ragdoll Gems</h3>
            <p class="text-xs text-slate-500">Gentle and affectionate friends.</p>
        </div>

      </div>

      <!-- Pagination Dots -->
      <div class="flex justify-center gap-2">
        <div class="w-2 h-2 rounded-full bg-slate-300"></div>
        <div class="w-2 h-2 rounded-full bg-slate-900"></div>
        <div class="w-2 h-2 rounded-full bg-slate-300"></div>
      </div>

    </div>
  </section>
</template>
