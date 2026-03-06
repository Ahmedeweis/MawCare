<template>
  <section class="px-8 py-16 bg-[#EAEAEA]">
    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

      <!-- Left Content -->
      <div>
        <h2 class="text-4xl font-bold text-slate-900 mb-6">Wellness<br/>Consultations</h2>
        <p class="text-slate-500 mb-8 max-w-md">
            Ensure your cat's health with our expert wellness consultations. We provide comprehensive checkups and advice.
        </p>

        <div class="space-y-6 mb-10">
            <div class="flex gap-4">
                <div class="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 shrink-0 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-4 h-4">
                        <path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" />
                    </svg>
                </div>
                <div>
                    <h4 class="font-bold text-slate-900">Comprehensive Health Checkups</h4>
                    <p class="text-xs text-slate-500">Regular screening for early detection of issues.</p>
                </div>
            </div>
            <div class="flex gap-4">
                <div class="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 shrink-0 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-4 h-4">
                        <path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" />
                    </svg>
                </div>
                <div>
                    <h4 class="font-bold text-slate-900">Dietary Guidance</h4>
                    <p class="text-xs text-slate-500">Advice on the best food for your cat's age and breed.</p>
                </div>
            </div>
            <div class="flex gap-4">
                <div class="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 shrink-0 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-4 h-4">
                        <path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" />
                    </svg>
                </div>
                <div>
                    <h4 class="font-bold text-slate-900">Vaccinations & Preventative Care</h4>
                    <p class="text-xs text-slate-500">Keeping your cat safe from common diseases.</p>
                </div>
            </div>
        </div>

        <button class="bg-orange-400 text-white px-8 py-3 rounded-full font-medium hover:bg-orange-500 transition-colors shadow-lg shadow-orange-200">
            Book Consultation
        </button>
      </div>

      <!-- Right Images -->
      <div class="flex justify-center gap-6 relative">
        <!-- Vet 1 -->
        <div class="w-48 h-64 bg-white rounded-t-[3rem] rounded-b-3xl overflow-hidden shadow-lg mt-12">
            <img src="https://placehold.co/300x400/f1f5f9/1e293b?text=Vet+Male" alt="Vet" class="w-full h-full object-cover" />
        </div>
        <!-- Vet 2 -->
        <div class="w-48 h-64 bg-white rounded-t-[3rem] rounded-b-3xl overflow-hidden shadow-lg -mt-4">
            <img src="https://placehold.co/300x400/f8fafc/1e293b?text=Vet+Female" alt="Vet" class="w-full h-full object-cover" />
        </div>

        <!-- Decorative Line -->
        <svg class="absolute -right-10 top-1/2 w-32 h-32 text-green-300 -z-10" viewBox="0 0 100 100" fill="none" stroke="currentColor">
             <path d="M0 50 Q 50 0, 100 50" stroke-width="2" />
        </svg>
      </div>

    </div>
  </section>
</template>
