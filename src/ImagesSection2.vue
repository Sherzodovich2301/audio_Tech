<template>
  <div class="max-w-[1250px] flex justify-between m-auto mt-[50px]">
      <div class="w-[400px] rounded-[20px] overflow-hidden cursor-pointer group bg-white h-[430px] duration-500 transition-all hover:bg-zinc-100">
        <img class="h-[260px] rounded-[20px] group-hover:scale-[1.1] transition-all duration-500 mb-[50px]" :src="Radio" alt="">
        <p class="text-[30px] text-gray-700 group-hover:translate-x-[20px] transition-all duration-500 mb-[8px]">The Evolution of Speakers</p>
        <p class="text-[19px] group-hover:translate-x-[20px] transition-all duration-500">Feb 1, 2025</p>
      </div>

    <div class="w-[400px] rounded-[20px] overflow-hidden cursor-pointer group bg-white h-[430px] duration-500 transition-all hover:bg-zinc-100">
      <img class="h-[260px] w-[400px] rounded-[20px] group-hover:scale-[1.1] transition-all duration-500 mb-[50px]" :src="Fake" alt="">
      <p class="text-[30px] text-gray-700 group-hover:translate-x-[20px] transition-all duration-500 mb-[8px]">The Evolution of Speakers</p>
      <p class="text-[19px] group-hover:translate-x-[20px] transition-all duration-500">Feb 1, 2025</p>
    </div>

    <div class="w-[400px] rounded-[20px] overflow-hidden cursor-pointer group bg-white h-[430px] duration-500 transition-all hover:bg-zinc-100">
      <img class="h-[260px] rounded-[20px] group-hover:scale-[1.1] transition-all duration-500 mb-[50px]" :src="Polo" alt="">
      <p class="text-[30px] text-gray-700 group-hover:translate-x-[20px] transition-all duration-500 mb-[8px]">The Evolution of Speakers</p>
      <p class="text-[19px] group-hover:translate-x-[20px] transition-all duration-500">Feb 1, 2025</p>
    </div>
  </div>
</template>

<script setup>
    import Radio from "./Img/radio.avif"
    import Fake from "./Img/qora img.avif"
    import Polo from "./Img/opani rasmi.avif"
</script>

<style lang="scss" scoped>

</style>