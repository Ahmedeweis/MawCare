<template>
  <div class="font-sans antialiased text-slate-900 bg-[#F5F5F5] min-h-screen">
    <NavBar />

    <main class="pt-[120px] pb-24 px-8 lg:px-16 max-w-[1400px] mx-auto">
      <!-- Hero / Header -->
      <div class="mb-16 text-center lg:text-left flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
        <div>
          <h1 class="text-6xl lg:text-7xl font-black text-[#1c1e27] leading-[0.9] tracking-tighter mb-6">
            Premium <br />Food Collection
          </h1>
          <p class="text-[#495166] text-xl font-medium max-w-xl leading-relaxed">
            Tailored nutrition for every stage of your cat's life. From organic choices to kitten-specific formulas.
          </p>
        </div>

        <!-- Filter Bar -->
        <div class="flex flex-wrap gap-3 justify-center lg:justify-start">
          <button v-for="cat in categories" :key="cat" @click="activeCategory = cat"
            :class="activeCategory === cat ? 'bg-[#ff734d] text-white' : 'bg-white text-[#495166] hover:bg-gray-100'"
            class="px-6 py-3 rounded-full font-bold text-sm transition-all duration-300 shadow-sm">
            {{ cat }}
          </button>
        </div>
      </div>

      <!-- Product Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <div v-for="product in filteredProducts" :key="product.id"
          class="group bg-white rounded-[2rem] shadow-[0_10px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)] transition-all duration-500 flex flex-col relative overflow-hidden h-full border border-gray-100/50">

          <!-- Image Section: Full Width & Top Bleed -->
          <div class="relative w-full aspect-[4/4] overflow-hidden bg-[#F9FAFB]">
            <!-- Top Actions Overlay -->
            <div class="absolute top-4 left-4 right-4 flex justify-between items-center z-20">
              <span v-if="product.tag"
                class="bg-[#1c1e27] text-white text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg">
                {{ product.tag }}
              </span>
              <div v-else></div>
              <button
                class="w-9 h-9 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-gray-400 hover:text-[#ff734d] shadow-sm transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5"
                  stroke="currentColor" class="w-5 h-5">
                  <path stroke-linecap="round" stroke-linejoin="round"
                    d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              </button>
            </div>

            <!-- The Image (Full Bleed) -->
            <img :src="product.image" :alt="product.name"
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />

            <!-- Subtle Bottom Fade for Image -->
            <div class="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent"></div>
          </div>

          <!-- Content Section: With Padding -->
          <div class="p-6 flex-grow flex flex-col gap-3 bg-white relative z-10">
            <h3
              class="text-lg font-black text-[#1c1e27] leading-tight group-hover:text-[#ff734d] transition-colors line-clamp-2 min-h-[48px]">
              {{ product.name }}
            </h3>

            <!-- 1. Price Section (Horizontal Layout) -->
            <div class="flex items-center gap-2 mt-2">
              <span class="text-2xl font-black text-[#1c1e27] tracking-tighter">${{ product.price }}</span>
              <span class="text-[11px] text-red-500 font-extrabold bg-red-50 px-1.5 py-0.5 rounded-md">(-{{
                product.discount }}%)</span>
              <span class="text-xs text-gray-400 line-through font-bold">${{ product.oldPrice }}</span>
            </div>

            <!-- 2. Rating Section -->
            <div class="flex items-center gap-1.5">
              <div class="flex items-center text-amber-400">
                <svg v-for="i in 5" :key="i" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
                  class="w-3.5 h-3.5">
                  <path fill-rule="evenodd"
                    d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.321 21.243c-1.022.618-2.231-.28-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
                    clip-rule="evenodd" />
                </svg>
              </div>
              <span class="text-xs font-black text-[#1c1e27]">{{ product.rating }}</span>
              <span class="text-[11px] text-[#495166] font-bold">({{ product.reviews }}k Reviews)</span>
            </div>

            <!-- 3. Availability Section -->
            <div class="flex items-center gap-2 mb-2">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span class="text-[11px] font-black text-emerald-700 uppercase tracking-widest">In Stock</span>
            </div>

            <!-- Add to Cart Button (Full Width) -->
            <button
              class="w-full bg-[#1c1e27] hover:bg-[#ff734d] text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all duration-300 shadow-xl shadow-black/5 hover:shadow-orange-200">
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="filteredProducts.length === 0" class="py-24 text-center">
        <p class="text-2xl font-bold text-[#495166]">No products found in this category.</p>
        <button @click="activeCategory = 'All'" class="mt-4 text-[#ff734d] font-black underline underline-offset-8">Show
          all products</button>
      </div>
    </main>

    <Footer />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import NavBar from '../components/landing/NavBar.vue'
import Footer from '../components/landing/Footer.vue'

const categories = ['All', 'Dry Food', 'Wet Food', 'Organic', 'Kitten']
const activeCategory = ref('All')

const products = ref([
  {
    id: 1,
    name: 'Wild Atlantic Salmon - Grain-Free Kibble with Sweet Potato',
    category: 'Dry Food',
    price: 45.00,
    oldPrice: 52.00,
    discount: 14,
    rating: 4.8,
    reviews: 12.5,
    description: 'Grain-free kibble with fresh salmon and sweet potato.',
    image: '/food_dry_kibble.png',
    tag: 'Bestseller'
  },
  {
    id: 2,
    name: 'Organic Beef Terrine - Slow-Cooked Savory Canned Food',
    category: 'Wet Food',
    price: 3.50,
    oldPrice: 4.50,
    discount: 22,
    rating: 4.9,
    reviews: 8.2,
    description: 'Slow-cooked organic beef in rich savory gravy.',
    image: '/food_wet_canned.png',
    tag: 'Organic'
  },
  {
    id: 3,
    name: 'Raw Wellness Mix - Freeze-Dried Ultra Premium Vitality Mix',
    category: 'Organic',
    price: 85.00,
    oldPrice: 99.00,
    discount: 15,
    rating: 5.0,
    reviews: 2.1,
    description: 'Freeze-dried raw morsels for ultimate vitality.',
    image: '/food_raw_freeze.png',
    tag: 'Premium'
  },
  {
    id: 4,
    name: 'Junior Growth Formula - Development & Brain Support Kitten Food',
    category: 'Kitten',
    price: 38.00,
    oldPrice: 45.00,
    discount: 16,
    rating: 4.7,
    reviews: 5.4,
    description: 'Specialized nutrition for developing bones and brain.',
    image: '/food_kitten.png',
    tag: 'New'
  },
  {
    id: 5,
    name: 'Ocean Whitefish & Tuna - Active Indoor High Protein Blend',
    category: 'Dry Food',
    price: 42.00,
    oldPrice: 48.00,
    discount: 12,
    rating: 4.6,
    reviews: 3.9,
    description: 'High protein ocean blend for active indoor cats.',
    image: '/food_dry_kibble.png'
  },
  {
    id: 6,
    name: 'Heritage Chicken Pate - Classic Smooth Grain-Free Pate',
    category: 'Wet Food',
    price: 2.90,
    oldPrice: 3.50,
    discount: 17,
    rating: 4.8,
    reviews: 11.0,
    description: 'Classic smooth pate made with free-range chicken.',
    image: '/food_wet_canned.png'
  },
  {
    id: 7,
    name: 'Superfood Greens Mix - Pure Botanical Vitamins & Minerals',
    category: 'Organic',
    price: 55.00,
    oldPrice: 65.00,
    discount: 15,
    rating: 4.9,
    reviews: 1.5,
    description: 'Vitamins and minerals sourced from pure botanicals.',
    image: '/food_organic.png'
  },
  {
    id: 8,
    name: 'Gently Grilled Turkey - Tender Chunks in Natural Juice',
    category: 'Wet Food',
    price: 4.00,
    oldPrice: 5.00,
    discount: 20,
    rating: 4.5,
    reviews: 4.2,
    description: 'Tender turkey chunks grilled to perfection.',
    image: '/food_wet_canned.png'
  }
])

const filteredProducts = computed(() => {
  if (activeCategory.value === 'All') return products.value
  return products.value.filter(p => p.category === activeCategory.value)
})
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
