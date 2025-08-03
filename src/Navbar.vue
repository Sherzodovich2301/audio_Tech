<template>
  <div class="max-w-[1500px] scroll-smooth m-auto">
    <div class="h-[80px] w-full bg-white z-50 fixed">
        <nav class="w-[1200px] h-[80px] flex  items-center justify-between m-auto ">
            <h1 @click="SetUpGuy('Micro')" class="cursor-pointer font-[500] text-[33px]">SONIC</h1>
          <ul class="flex gap-[30px]">
            <li @click="SetUpGuy('LatestInnovation')" class="cursor-pointer text-[17px] font-[400] text-gray-600">
              About
            </li>
            <li @click="SetUpGuy('ProductSection')" class="text-[17px] font-[400] cursor-pointer text-gray-600">Features</li>
            <li @click="SetUpGuy('ImageSection')" class="text-[17px] font-[400] cursor-pointer text-gray-600">Products</li>
            <li class="text-[17px] font-[400] cursor-pointer text-gray-600">Contact</li>
          </ul>
            <button class="text-black w-[130px] h-[55px] hover:border-black transition-all rounded-[27px] border-[1px] border-gray-400">
              Buy now
            </button>
        </nav>
    </div>
  </div>
</template>

<script setup>
  function SetUpGuy(id){
    const tanlangan = document.getElementById(id)
    if(tanlangan){
      tanlangan.scrollIntoView({behavior: "smooth"})
    }
  }
</script>

<style lang="scss" scoped>

</style>
