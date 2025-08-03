<template>
  <div id="Micro" class="scroll-smooth max-w-[1200px] m-auto pt-[180px]">
    <div ref="MakroBee" class="w-full text-center transition-all duration-700 ease-in-out transform" :class="{'translate-y-[-100px] opacity-0 ' : Tekshirish, 'translate-y-0 opacity-100' : !Tekshirish}">
      <article class="text-center max-w-[700px] m-auto">
        <p class="text-[63px] font-[650] leading-[80px] mb-[30px]">Immersive Sound, Simplified</p>
      </article>
      <article class="text-center max-w-[800px] text-[21px] text-gray-700 m-auto mb-[30px]">
        <p>Our most recent breakthrough in audio devices blends exceptional audio performance with unparalleled toughness and elegance.</p>
      </article>
      <button class="text-white w-[130px] h-[55px] hover:border-black transition-all bg-black rounded-[27px] border-[1px] border-gray-400">
        Buy now
      </button>
    </div>
    <article
        ref="MakroBee"
        class="max-w-[650px] m-auto transition-all duration-700 ease-in-out transform"
        :class="{'translate-y-0 opacity-100 scale-[1.1]' : Tekshirish, 'translate-y-20 opacity-0' : !Tekshirish}"
    >
      <img class="relative z-0 w-[800px] h-[470px]" :src="mikrafon" alt="">
    </article>
  </div>
</template>

<script setup>
import mikrafon from "./Img/mikrafon.avif";
import {ref, onMounted} from "vue";
const MakroBee = ref(null)
const Tekshirish = ref(false)
onMounted(()=>{
  const hooker = new IntersectionObserver(
      ([enger])=>{
        Tekshirish.value = enger.isIntersecting
      },
      { threshold: 0.7, rootMargin: "0px 0px -80px 0px" }
  )
  if(MakroBee.value) hooker.observe(MakroBee.value)
})
</script>

<style lang="scss" scoped>

</style>
