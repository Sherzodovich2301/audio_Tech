<template>
  <div id="ProductSection" class="max-w-[1250px] m-auto flex items-center justify-between mt-[150px]">
      <div class="w-[650px]">
          <p class="font-[400] mb-[30px] text-[22px]">The Perfect Sound, Anywhere</p>
        <p class="text-[40px] leading-[50px] mb-[50px]">Experience crystal-clear audio with deep bass and immersive sound. </p>
        <p class="font-[400] mb-[30px] text-[22px]">Our smart speaker is designed to fill your space with rich, high-fidelity sound—whether you're at home or on the go.</p>
        <button class="text-white w-[130px] h-[55px] hover:border-black transition-all bg-black rounded-[27px] border-[1px] border-gray-400">
          Buy now
        </button>
      </div>
    <img class="w-[550px] h-[600px] rounded-[20px]" :src="img1" alt="">
  </div>
</template>

<script setup>
  import img1 from "@/Img/img 1.avif"
</script>

<style lang="scss" scoped>

</style>