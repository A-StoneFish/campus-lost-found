<script setup>
import Feed from './Feed.vue'
import Trend from './Trend.vue'
import Owner from './Owner.vue'
import Match from './Match.vue'
import Tasks from './Tasks.vue'
import Summary from './Summary.vue'
import Top from './Top.vue'
import Panel from './Panel.vue'
import Work from './Work.vue'
import { ref } from 'vue'
import { nav, page, go, query, open, notice, modal } from './store.js'
import { Bell, Search } from 'lucide-vue-next'
const scale = ref(1),
  mobile = ref(false),
  unit = ref(1)
function size() {
  const w = document.documentElement.clientWidth
  mobile.value = w < 940
  scale.value = mobile.value ? 1 : Math.min(1.25, w / 1440)
  unit.value = Math.min(w - 28, 590)
}
size()
window.addEventListener('resize', size)
</script>
<template>
  <main
    :class="{ mobile }"
    :style="{
      '--z': scale,
      '--unit': unit + 'px',
      '--sm': unit / 364,
      '--mid': unit / 584,
      '--wide': unit / 668,
    }"
  >
    <Top v-if="!mobile" />
    <header v-else class="mobileTop">
      <div>
        <img src="./art/img9.svg" width="36" alt="" /><b>校园失物招领·AI系统</b
        ><button aria-label="通知" @click="open('系统动态')"><Bell /></button
        ><button aria-label="个人中心" @click="open('个人中心')">
          <img src="./art/avatar.webp" width="32" alt="" />
        </button>
      </div>
      <nav>
        <button
          v-for="(name, i) in nav"
          :key="name"
          :aria-current="page === i ? 'page' : undefined"
          @click="go(i)"
        >
          {{ name }}
        </button>
      </nav>
      <form v-if="page === 0" @submit.prevent="go(1, -1, query)">
        <input v-model="query" placeholder="搜索物品、学生、地点" /><button aria-label="搜索">
          <Search />
        </button>
      </form>
    </header>
    <template v-if="!page"><Summary /><Tasks /><Match /><Owner /><Trend /><Feed /></template>
    <Work v-else />
  </main>
  <Panel />
  <div v-if="notice && !modal" class="toast" role="status">{{ notice }}</div>
</template>
