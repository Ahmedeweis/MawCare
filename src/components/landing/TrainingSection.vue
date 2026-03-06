<template>
  <section class="px-8 py-16 bg-[#EAEAEA]">
    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

      <!-- Left Images -->
      <div class="relative h-[500px]">
        <!-- Main Image -->
        <div class="absolute left-0 top-0 w-64 h-80 rounded-[3rem] overflow-hidden shadow-xl z-10">
            <img src="https://placehold.co/300x400/f1f5f9/1e293b?text=Woman+Cat" alt="Training" class="w-full h-full object-cover" />
        </div>
        <!-- Secondary Image -->
        <div class="absolute right-10 bottom-10 w-56 h-56 rounded-full overflow-hidden border-4 border-white shadow-lg z-20">
            <img src="https://placehold.co/300x300/fed7aa/1e293b?text=Cat+Eating" alt="Cat Eating" class="w-full h-full object-cover" />
        </div>
        <!-- Decorative Line -->
        <svg class="absolute left-1/2 top-1/4 w-48 h-48 text-slate-800 z-0" viewBox="0 0 100 100" fill="none" stroke="currentColor">
             <path d="M0 0 Q 50 50, 100 100" stroke-width="1" />
        </svg>
      </div>

      <!-- Right Content -->
      <div>
        <h2 class="text-4xl font-bold text-slate-900 mb-6">Behavior Training</h2>
        <p class="text-slate-500 mb-8">
            Understanding your cat's behavior is key to a happy relationship. We offer expert training guides.
        </p>

        <div class="space-y-6 mb-10">
            <div class="flex gap-4">
                <div class="w-2 h-2 rounded-full bg-orange-500 mt-2 shrink-0"></div>
                <div>
                    <h4 class="font-bold text-slate-900">Behavior Assessment</h4>
                    <p class="text-xs text-slate-500">Identify the root cause of behavioral issues.</p>
                </div>
            </div>
            <div class="flex gap-4">
                <div class="w-2 h-2 rounded-full bg-orange-500 mt-2 shrink-0"></div>
                <div>
                    <h4 class="font-bold text-slate-900">Custom Training Plans</h4>
                    <p class="text-xs text-slate-500">Tailored solutions for your cat's specific needs.</p>
                </div>
            </div>
            <div class="flex gap-4">
                <div class="w-2 h-2 rounded-full bg-orange-500 mt-2 shrink-0"></div>
                <div>
                    <h4 class="font-bold text-slate-900">Ongoing Support</h4>
                    <p class="text-xs text-slate-500">We are here to help you every step of the way.</p>
                </div>
            </div>
        </div>

        <button class="bg-orange-400 text-white px-8 py-3 rounded-full font-medium hover:bg-orange-500 transition-colors shadow-lg shadow-orange-200">
            Get Training
        </button>
      </div>

    </div>
  </section>
</template>
