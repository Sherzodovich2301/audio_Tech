<script setup>
  import Navbar from "@/Navbar.vue";
  import MicrophoneS from "@/microphoneS.vue";
  import LatestInnovation from "@/LatestInnovation.vue"
  import ProductInfoS from "@/ProductInfoS.vue";
  import ProductInfoS2 from "@/ProductInfoS2.vue";
  import EnginersS from "@/EnginersS.vue";
  import SailingCard from "@/SailingCard.vue";
  import TimeEleganceS from "@/TimeEleganceS.vue";
  import ImgSection from "@/ImgSection.vue";
  import SoundInsight from "@/SoundInsight.vue";
  import ImagesSection2 from "@/ImagesSection2.vue";
  import Footer from "@/Footer.vue";

</script>

<template>
  <body class="scroll-smooth"></body>
  <div class="h-[700vh]">
    <Navbar/>
    <MicrophoneS/>
    <LatestInnovation/>
    <ProductInfoS/>
    <ProductInfoS2/>
    <EnginersS/>
    <SailingCard/>
    <TimeEleganceS/>
    <ImgSection/>
    <SoundInsight/>
    <ImagesSection2/>
    <Footer/>
  </div>

  <div class="glass-overlay"></div>
</template>

<style scoped>

</style>
