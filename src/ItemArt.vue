<script setup>
import { Backpack, IdCard, Package } from 'lucide-vue-next'
defineProps(['item'])
</script>
<template>
  <img v-if="item.pic" class="itemArt" :src="item.pic" :alt="item.name" /><component
    v-else
    class="itemArt"
    :is="item.name.includes('包') ? Backpack : item.name.includes('卡') ? IdCard : Package"
    :stroke-width="1.25"
  />
</template>
