<template>
  <nav class="w-full flex items-center justify-between px-16 py-8 bg-transparent">
    <!-- Left: Links -->
    <div class="flex items-center gap-8 text-sm font-extrabold tracking-wide text-[#222]">
      <a href="#" class="text-[#141724]">Home</a>
      <a href="#" class="text-[#3b4356] hover:text-[#141724] transition-colors">Services</a>
      <a href="#" class="text-[#3b4356] hover:text-[#141724] transition-colors">Adoption</a>
    </div>

    <!-- Center: Logo -->
    <div class="absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
      <!-- Minimalist Cat Logo -->
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
        class="text-[#141724]">
        <!-- Main Face -->
        <path fill-rule="evenodd" clip-rule="evenodd"
          d="M12 21C6.47715 21 2 16.5228 2 11V8L7 11.5L9 8H15L17 11.5L22 8V11C22 16.5228 17.5228 21 12 21ZM8.5 13C9.32843 13 10 12.3284 10 11.5C10 10.6716 9.32843 10 8.5 10C7.67157 10 7 10.6716 7 11.5C7 12.3284 7.67157 13 8.5 13ZM17 11.5C17 12.3284 16.3284 13 15.5 13C14.6716 13 14 12.3284 14 11.5C14 10.6716 14.6716 10 15.5 10C16.3284 10 17 10.6716 17 11.5Z"
          fill="currentColor" />
        <!-- Eyes -->
        <circle cx="8" cy="13.5" r="1.5" fill="white" />
        <circle cx="16" cy="13.5" r="1.5" fill="white" />
        <!-- Nose -->
        <path d="M12 16.5L13 15H11L12 16.5Z" fill="white" />
      </svg>
      <span class="font-extrabold text-2xl tracking-tight text-[#141724]">Mawcare</span>
    </div>

    <!-- Right: Links -->
    <div class="flex items-center gap-8 text-sm font-extrabold tracking-wide text-[#222]">
      <a href="#" class="text-[#141724]">About</a>
      <a href="#" class="text-[#141724]">Plans</a>
    </div>
  </nav>
</template>

<script setup>
</script>
