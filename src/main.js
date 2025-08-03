import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')
// main.js yoki <script setup> ichida
import Lenis from '@studio-freight/lenis'

const major = new Lenis({
    duration: 2.0,
    smooth: true,
})

function raf(time) {
    major.raf(time)
    requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

