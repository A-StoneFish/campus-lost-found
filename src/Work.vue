<script setup>
import { computed, ref, watch } from 'vue'
import { ArrowRight, Plus, Search, Download, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import {
  go,
  nav,
  page,
  items,
  active,
  filter,
  query,
  results,
  categories,
  counts,
  index,
  open,
  historyMode,
  weeks,
  terms,
  term,
} from './store.js'
import ItemArt from './ItemArt.vue'
import Trend from './Trend.vue'
import Feed from './Feed.vue'
import Match from './Match.vue'
import Owner from './Owner.vue'
const n = ref(0)
watch([results, page], () => {
  n.value = 0
})
const sum = (a) => a.reduce((s, v) => s + v, 0)
const stats = computed(() => [
  sum(weeks.value[0]),
  sum(weeks.value[1]),
  Math.max(...weeks.value[0]),
  Math.max(...weeks.value[1]),
])
function download() {
  const csv = [
    '周次,新增失物,成功认领',
    ...weeks.value[0].map((v, i) => [i + 1, v, weeks.value[1][i]].join(',')),
  ].join('\r\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }))
  a.download = terms[term.value] + '-示例趋势.csv'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
function toggleHistory() {
  historyMode.value = !historyMode.value
  filter.value = -1
  query.value = ''
}
function clearFilters() {
  filter.value = -1
  query.value = ''
  historyMode.value = false
}
</script>
<template>
  <section class="work">
    <header class="pageTitle">
      <div>
        <small>校园失物招领　/　{{ nav[page] }}</small>
        <h1>{{ nav[page] }}</h1>
      </div>
      <button v-if="page === 1" class="blue" @click="open('登记失物')"><Plus />登记失物</button>
      <button
        v-else-if="page === 3"
        class="soft"
        @click="toggleHistory"
      >
        {{ historyMode ? '返回待办' : '已处理记录' }}<ArrowRight />
      </button>
      <button v-else-if="page === 4" class="blue" @click="download"><Download />导出趋势数据</button>
      <button v-else class="soft" @click="go(3)">审核中心<ArrowRight /></button>
    </header>
    <section class="surface list" v-if="page === 1 || page === 3">
      <div class="tools">
        <button
          v-for="(label, i) in ['全部', ...categories]"
          :key="i"
          :class="{ blue: filter === i - 1 }"
          @click="filter = i - 1"
        >
          {{ label }} <span v-if="page === 3 && !historyMode && i">{{ counts[i - 1] }}</span>
        </button>
        <label
          ><Search /><input
            type="search"
            v-model="query"
            aria-label="列表搜索"
            placeholder="物品、编号、地点、学生"
        /></label>
      </div>
      <div class="line labels">
        <span>物品 / 编号</span><span>拾取地点</span><span>登记时间</span><span>事项类型</span
        ><span>当前状态</span><span>操作</span>
      </div>
      <button
        class="line row"
        v-for="r in results.slice(n * 7, n * 7 + 7)"
        :key="r.id"
        @click="open(page === 3 && !historyMode ? '人工复核' : '物品详情', r)"
      >
        <span class="object"
          ><span class="thumb"><ItemArt :item="r" /></span
          ><span
            ><b>{{ r.name }}</b
            ><small>{{ r.id }}</small></span
          ></span
        >
        <span>{{ r.place }}</span><span>{{ r.time }}</span
        ><span>{{ categories[r.type] || '常规登记' }}</span
        ><span
          ><em :class="{ done: r.status !== '待处理' }">{{ r.status }}</em></span
        >
        <span class="link">{{ page === 3 && !historyMode ? '处理' : '详情' }} <ArrowRight /></span>
      </button>
      <div v-if="!results.length" class="empty">
        <Search />没有符合条件的记录<button
          class="soft"
          @click="clearFilters"
        >
          查看全部
        </button>
      </div>
      <footer>
        共 {{ results.length }} 条 · {{ historyMode ? '已处理记录' : '本地演示' }}
        <div>
          <button aria-label="上一页" :disabled="!n" @click="n--"><ChevronLeft /></button>{{ n + 1 }} /
          {{ Math.max(1, Math.ceil(results.length / 7))
          }}<button aria-label="下一页" :disabled="(n + 1) * 7 >= results.length" @click="n++">
            <ChevronRight />
          </button>
        </div>
      </footer>
    </section>
    <div v-if="page === 2" class="matches">
      <aside class="surface">
        <h2>匹配队列</h2>
        <button
          v-for="(r, i) in items.filter((x) => x.who)"
          :key="r.id"
          class="case"
          :class="{ picked: i === index }"
          @click="index = i"
        >
          <span class="thumb"><ItemArt :item="r" /></span
          ><span
            >{{ r.name }}<small>{{ r.place }} · {{ r.time }}</small></span
          ><em>{{ r.score }}%</em>
        </button>
      </aside>
      <Match /><Owner />
      <div class="surface evidence">
        <h2>核对信息</h2>
        <div class="pair">
          <section>
            <small>拾物记录 · {{ active.id }}</small>
            <h3>{{ active.name }}</h3>
            {{ active.place }}　{{ active.time }}
            <p>{{ active.tags.join(' · ') }}</p>
          </section>
          <ArrowRight />
          <section>
            <small>寻物登记 · {{ active.who }}</small>
            <h3>{{ active.name }}</h3>
            {{ active.place }}　{{ active.time.slice(0, 3)
            }}{{ String((Number(active.time.slice(-2)) + 5) % 60).padStart(2, '0') }}
            <p>{{ active.why[1] }}</p>
          </section>
        </div>
        <footer>
          匹配度为演示值，归属需人工核实。<button class="blue" @click="open('人工复核')">
            核对并处理<ArrowRight />
          </button>
        </footer>
      </div>
    </div>
    <div v-if="page === 4" class="analytics">
      <div class="metrics">
        <div
          class="surface"
          v-for="(label, i) in ['累计新增失物', '累计成功认领', '单周新增峰值', '单周认领峰值']"
          :key="i"
        >
          <small>{{ label }}</small
          ><strong>{{ stats[i] }}</strong> 件
        </div>
      </div>
      <Trend /><Feed />
      <div class="surface weekly">
        <h2>
          每周明细 <small>{{ terms[term] }} · 演示数据</small>
        </h2>
        <div class="tableScroll">
          <table>
            <thead>
              <tr>
                <th>统计项目</th>
                <th v-for="i in 10" :key="i">第{{ i }}周</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, i) in weeks" :key="i">
                <th>{{ ['新增失物', '成功认领'][i] }}</th>
                <td v-for="(v, j) in row" :key="j">{{ v }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>
