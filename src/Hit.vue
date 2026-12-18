<script setup>
defineProps(['box', 'label'])
</script>
<template>
  <button
    type="button"
    class="hit"
    :aria-label="label"
    :title="label"
    :style="{ left: box[0] + 'px', top: box[1] + 'px', width: box[2] + 'px', height: box[3] + 'px' }"
  ></button>
</template>
