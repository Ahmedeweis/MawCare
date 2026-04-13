<template>
  <section class="max-w-[1400px] mx-auto px-8 lg:px-16 py-20 bg-[#F5F5F5] overflow-hidden">

    <!-- Header -->
    <div class="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-4">
      <h2 class="text-3xl md:text-5xl font-black text-[#1c1e27] leading-[1.0]">
        The Perfection Of<br />Groomed Cats
      </h2>
      <p class="text-[#495166] text-lg max-w-xs leading-snug">
        at maw care, we take pride in pampering and grooming every cat to their finest.
      </p>
    </div>

    <!-- Carousel Track -->
    <div class="overflow-hidden rounded-[2rem]">
      <div
        class="flex transition-transform duration-500 ease-in-out"
        :style="{ transform: `translateX(-${activeIndex * 100}%)` }"
      >
        <!-- Slide: all 3 cats shown together -->
        <div class="min-w-full grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-for="cat in slides[0]" :key="cat.name" class="group cursor-pointer">
            <div class="rounded-[2.5rem] overflow-hidden h-[320px] mb-5 shadow-lg">
              <img :src="cat.img" :alt="cat.name"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <h3 class="text-xl font-black text-[#1c1e27] mb-1">{{ cat.name }}</h3>
            <p class="text-[#495166] text-base font-medium leading-snug max-w-[240px]">{{ cat.desc }}</p>
          </div>
        </div>

        <!-- Slide 2: repeat same for more content -->
        <div class="min-w-full grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-for="cat in slides[1]" :key="cat.name + '-2'" class="group cursor-pointer">
            <div class="rounded-[2.5rem] overflow-hidden h-[320px] mb-5 shadow-lg">
              <img :src="cat.img" :alt="cat.name"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <h3 class="text-xl font-black text-[#1c1e27] mb-1">{{ cat.name }}</h3>
            <p class="text-[#495166] text-base font-medium leading-snug max-w-[240px]">{{ cat.desc }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Dots Navigation -->
    <div class="flex justify-center gap-2 mt-10">
      <button
        v-for="(_, i) in slides"
        :key="i"
        @click="activeIndex = i"
        class="rounded-full transition-all duration-300"
        :class="activeIndex === i
          ? 'bg-[#ff734d] w-6 h-2.5'
          : 'bg-[#495166]/30 w-2.5 h-2.5'"
      ></button>
    </div>

  </section>
</template>

<script setup>
import { ref } from 'vue'

const activeIndex = ref(0)

const slides = [
  [
    { name: 'fluffy felines', img: '/groomed_fluffy.png', desc: 'soft, luxurious coats that are perfect for cuddles.' },
    { name: 'royal cats', img: '/groomed_royal.png', desc: 'sophisticated styles for majestic felines.' },
    { name: 'ragdoll cats', img: '/groomed_ragdoll.png', desc: 'relaxed, floppy nature when picked up.' }
  ],
  [
    { name: 'ragdoll cats', img: '/groomed_ragdoll.png', desc: 'relaxed, floppy nature when picked up.' },
    { name: 'fluffy felines', img: '/groomed_fluffy.png', desc: 'soft, luxurious coats that are perfect for cuddles.' },
    { name: 'royal cats', img: '/groomed_royal.png', desc: 'sophisticated styles for majestic felines.' }
  ]
]
</script>

<style scoped></style>
