<template>
  <div class="max-w-[1250px] justify-between flex m-auto mt-[100px]">
    <div class="">
      <p class="text-[30px] font-[450] mb-[70px]">Welcome to Beyond FAQ!</p>
      <p class="text-[50px] w-[500px] leading-[60px] font-[400]">Everything You Need to Know About Our Speakers</p>
    </div>
    <div class="w-[650px] h-[600px] text-center">
      <p @click="Open = !Open" class="text-[30px] mb-[30px] cursor-pointer font-[450]">What makes your speakers stand out?</p>
      <p v-show="Open" :class="{'transition-all duration-500' : Open}" class="mb-[30px]">Our speakers deliver premium sound quality, sleek design, and long-lasting durability, ensuring an unmatched listening experience.</p>
      <p class="w-full h-[1px] mb-[60px] bg-black"></p>

      <p @click="isOpen = !isOpen" class="text-[30px] mb-[30px] cursor-pointer font-[450]">Are your speakers compatible with all devices?</p>
      <p v-show="isOpen" :class="{'transition-all duration-500' : isOpen}" class="mb-[30px]">Yes! Our speakers connect seamlessly via Bluetooth, AUX, and USB, making them compatible with smartphones, tablets, laptops, and more.</p>
      <p class="w-full h-[1px] bg-black mb-[60px]"></p>

      <p @click="isTrusOpen = !isTrusOpen" class="text-[30px] mb-[30px] cursor-pointer font-[450]">How long does the battery last?</p>
      <p v-show="isTrusOpen" :class="{'transition-all duration-500' : isTrusOpen}" class="mb-[30px]">Depending on the model, our speakers offer up to 12–24 hours of continuous playtime on a full charge.</p>
      <p class="w-full h-[1px] mb-[60px] bg-black"></p>
    </div>
  </div>
</template>

<script setup>
  import {ref} from 'vue'
  const Open = ref(false)
  const isOpen = ref(false)
  const isTrusOpen = ref(false)
</script>

<style lang="scss" scoped>

</style>