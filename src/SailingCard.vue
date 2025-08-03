<template>
  <div class="max-w-[1250px] m-auto flex justify-between items-center mt-[60px]">
    <div class="w-[378px] h-[311px] cursor-pointer bg-gray-100 group flex justify-center items-center rounded-[20px]">
      <div class="w-[320px] h-[270px]">
        <EnvelopeIcon class="mb-[90px] group-hover:translate-y-[20px] transition-all duration-500 w-[30px] h-[30px]"/>
        <div>
          <p class="leading-[75px] group-hover:translate-x-[20px] transition-all duration-500 text-[30px] font-[700]">60K+ Units Sold</p>
          <p class="font-[400] group-hover:translate-x-[20px] transition-all duration-500 w-[320px] text-[22px]">Our speakers have reached over 60,000 satisfied customers.</p>
        </div>
      </div>
    </div>

    <div class="w-[378px] h-[311px] cursor-pointer group bg-gray-100 flex justify-center items-center rounded-[20px]">
      <div class="w-[320px] h-[270px]">
        <StarIcon class=" mb-[90px] group-hover:translate-y-[20px] transition-all duration-500 w-[30px] h-[30px]"/>
        <div>
          <p class="leading-[75px] group-hover:translate-x-[20px] transition-all duration-500 text-[30px] font-[700]">4.9/5 Average Rating</p>
          <p class="font-[400] group-hover:translate-x-[20px] transition-all duration-500 w-[320px] text-[22px]">Thousands of reviews praise our unmatched sound quality</p>
        </div>
      </div>
    </div>

    <div class="w-[378px] h-[310px] group cursor-pointer bg-gray-100 flex justify-center items-center rounded-[20px]">
      <div class="w-[320px] h-[270px]">
        <FlagIcon class="group-hover:translate-y-[20px] transition-all duration-500 mb-[90px] w-[30px] h-[30px]"/>
        <div>
          <p class="leading-[55px] group-hover:translate-x-[20px] transition-all duration-500 text-[30px] font-[700]">100+ Countries</p>
          <p class="font-[400] group-hover:translate-x-[20px] transition-all duration-500 w-[320px] text-[22px]">Our products are loved and shipped across more than 100 countries.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import {EnvelopeIcon, FlagIcon, StarIcon} from "@heroicons/vue/24/solid"
</script>

<style lang="scss" scoped>

</style>