<template>
  <section class="px-8 py-16 bg-[#F5F5F5]">
    <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">

      <!-- Left Column (Text) -->
      <div class="md:col-span-3 space-y-8">
        <div>
            <h2 class="text-3xl font-bold text-slate-900 mb-4">Cats Make Life Better</h2>
            <p class="text-sm text-slate-500 leading-relaxed">
                Cats are wonderful companions. They help reduce stress and anxiety, making your life happier and healthier.
            </p>
        </div>
        <div>
            <h3 class="font-bold text-slate-900 mb-2">Relaxation &<br/>Stress Relief</h3>
            <p class="text-xs text-slate-500 mb-4">
                Simply stroking a cat can lower your blood pressure and calm your mind.
            </p>
            <a href="#" class="text-orange-500 text-sm font-medium hover:underline">READ MORE ABOUT IT</a>
        </div>
      </div>

      <!-- Center Column (Oval Image) -->
      <div class="md:col-span-5 flex justify-center">
        <div class="relative w-64 h-80 rounded-[50%] overflow-hidden border-4 border-white shadow-xl">
            <img src="https://placehold.co/400x600/f1f5f9/1e293b?text=Kitten+Ball" alt="Playful Kitten" class="w-full h-full object-cover" />
        </div>
      </div>

      <!-- Right Column (Text + Image) -->
      <div class="md:col-span-4 space-y-8">
        <div>
            <p class="text-sm text-slate-500 mb-6">
                <span class="font-bold text-slate-900">15 years</span> of experience in cat care and behavior analysis. We know what your cat needs.
            </p>
            <button class="bg-orange-400 text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-orange-500 transition-colors shadow-lg shadow-orange-200">
                Learn More
            </button>
        </div>
        <div class="rounded-3xl overflow-hidden h-40 shadow-md">
            <img src="https://placehold.co/400x200/fed7aa/1e293b?text=Sleeping+Cat" alt="Sleeping Cat" class="w-full h-full object-cover" />
        </div>
      </div>

    </div>
  </section>
</template>
