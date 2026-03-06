<template>
  <footer class="bg-[#1A1A1A] text-white px-8 py-16">
    <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">

      <!-- Brand Column -->
      <div class="space-y-6">
        <div class="flex items-center gap-2">
            <div class="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
                </svg>
            </div>
            <span class="font-bold text-xl tracking-tight text-orange-500">Mawcare</span>
        </div>
        <p class="text-xs text-gray-400 max-w-xs">
            Best Health Care For Your Furry Friends.
        </p>
        <div class="flex gap-4">
            <a href="#" class="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors">
                <!-- FB Icon -->
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="#" class="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors">
                <!-- Insta Icon -->
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="#" class="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors">
                <!-- Twitter Icon -->
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
            </a>
        </div>
      </div>

      <!-- Quick Links -->
      <div>
        <h4 class="font-bold mb-6">Quick Links</h4>
        <ul class="space-y-4 text-xs text-gray-400">
            <li><a href="#" class="hover:text-white">About Us</a></li>
            <li><a href="#" class="hover:text-white">Pricing</a></li>
            <li><a href="#" class="hover:text-white">Our Boarding</a></li>
        </ul>
      </div>

      <!-- Grooming Packages -->
      <div>
        <h4 class="font-bold mb-6">Grooming Packages</h4>
        <ul class="space-y-4 text-xs text-gray-400">
            <li><a href="#" class="hover:text-white">Spa Treatments</a></li>
            <li><a href="#" class="hover:text-white">Nail Trimming</a></li>
            <li><a href="#" class="hover:text-white">Contact Us</a></li>
        </ul>
      </div>

      <!-- Subscribe -->
      <div>
        <h4 class="font-bold mb-6">Subscribe</h4>
        <div class="relative">
            <input type="email" placeholder="Enter your email" class="w-full bg-white text-slate-900 px-4 py-3 rounded-lg text-xs focus:outline-none" />
            <button class="absolute right-1 top-1 bottom-1 bg-orange-500 text-white px-3 rounded-md hover:bg-orange-600 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
            </button>
        </div>
        <p class="text-[10px] text-gray-500 mt-4">
            Join our newsletter to stay up to date on features and releases.
        </p>
      </div>

    </div>

    <div class="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 text-center text-[10px] text-gray-500">
        <p>@2025 Mawcare. All rights reserved.</p>
    </div>
  </footer>
</template>
