<template>
  <section id="faq" class="max-w-[1400px] mx-auto px-8 lg:px-16 py-20 bg-[#F5F5F5]">
    <div class="max-w-3xl mx-auto">

      <h2 class="text-3xl md:text-5xl font-black text-[#1c1e27] text-center mb-10 md:mb-14">FAQ</h2>

      <div class="flex flex-col gap-4">
        <div
          v-for="(item, index) in faqs"
          :key="index"
          class="rounded-[1.5rem] overflow-hidden shadow-sm cursor-pointer"
          @click="toggle(index)"
        >
          <!-- Question Row -->
          <button
            class="w-full flex items-center justify-between px-8 py-5 text-left transition-colors duration-300"
            :class="openIndex === index ? 'bg-[#1c1e27] text-white' : 'bg-white text-[#1c1e27] hover:bg-gray-50'"
          >
            <span class="font-bold text-lg">{{ item.question }}</span>
            <!-- Icon -->
            <span
              class="w-8 h-8 rounded-full flex items-center justify-center shrink-0 ml-4 transition-all duration-300"
              :class="openIndex === index ? 'bg-white/20' : 'bg-[#f0f1f3]'"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                stroke-width="2.5" stroke="currentColor" class="w-4 h-4 transition-transform duration-300"
                :class="openIndex === index ? 'rotate-45' : 'rotate-0'"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </span>
          </button>

          <!-- Answer (animated) -->
          <Transition name="accordion">
            <div
              v-if="openIndex === index"
              class="px-8 py-5 bg-white text-[#495166] text-base font-medium leading-relaxed border-t border-gray-100"
            >
              {{ item.answer }}
            </div>
          </Transition>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const openIndex = ref(0)

const toggle = (index) => {
  openIndex.value = openIndex.value === index ? null : index
}

const faqs = [
  {
    question: 'What Services Does Maw Care Offer?',
    answer: 'Maw Care offers a wide range of services including wellness consultations, grooming, boarding, behavior training, and a curated selection of premium cat food and accessories. We are dedicated to providing the best care for your feline friends.'
  },
  {
    question: 'How Do I Book An Appointment?',
    answer: 'You can book an appointment through our website by visiting the booking page, selecting your desired service, choosing a time slot that suits you, and completing the form. You will receive a confirmation email shortly after.'
  },
  {
    question: "What's The Best Food For My Cat?",
    answer: "The best food for your cat depends on their age, size, and breed. We offer personalized dietary guidance as part of our wellness consultations. Generally, a mix of high-quality dry and wet food is recommended to ensure proper hydration and nutrition."
  },
  {
    question: 'How Can I Tell If My Cat Is Stressed?',
    answer: 'Signs of a stressed cat include hiding, excessive grooming, changes in appetite, aggression, or unusual vocalization. Our behavior training experts can help you identify the root causes and provide tailored solutions to help your cat feel safe and calm.'
  }
]
</script>

<style scoped>
.accordion-enter-active,
.accordion-leave-active {
  transition: all 0.3s ease;
  overflow: hidden;
  max-height: 300px;
}
.accordion-enter-from,
.accordion-leave-to {
  max-height: 0;
  opacity: 0;
  padding-top: 0;
  padding-bottom: 0;
}
</style>
