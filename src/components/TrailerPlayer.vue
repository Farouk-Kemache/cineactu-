<template>
  <!-- Plyr sait gérer YouTube via data attributes -->
  <div
    class="plyr__video-embed"
    :id="`plyr-${embedId}`"
    :data-plyr-provider="'youtube'"
    :data-plyr-embed-id="embedId"
  ></div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import Plyr from 'plyr'

const props = defineProps({
  embedId: { type: String, required: true },   // ID YouTube (ex: "Way9Dexny3w")
  autoplay: { type: Boolean, default: false }
})

const player = ref(null)

const options = {
  // Options utiles
  autoplay: props.autoplay,
  clickToPlay: true,
  controls: [
    'play-large','play','progress','current-time','mute','volume','settings','pip','airplay','fullscreen'
  ],
  ratio: '16:9',
  youtube: {
    noCookie: true,         // utilise youtube-nocookie.com
    rel: 0,
    modestbranding: 1
  }
}

onMounted(() => {
  const el = document.getElementById(`plyr-${props.embedId}`)
  if (el) player.value = new Plyr(el, options)
})

onBeforeUnmount(() => {
  if (player.value) {
    player.value.destroy()
    player.value = null
  }
})

// (optionnel) si l'ID change dynamiquement
watch(() => props.embedId, (id) => {
  if (!player.value) return
  player.value.source = {
    type: 'video',
    sources: [{ src: id, provider: 'youtube' }]
  }
})
</script>

<style scoped>
/* Assure le ratio, même avant init JS */
.plyr__video-embed { aspect-ratio: 16/9; border-radius: 12px; overflow: hidden; }
</style>
