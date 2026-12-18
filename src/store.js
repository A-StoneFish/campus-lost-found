import { computed, ref, watch } from 'vue'
import buds from './art/buds.webp'
const backpack = null
import umbrella from './art/imgImage4.webp'
const card = null
import bottle from './art/imgImage6.webp'

export const nav = ['首页', '失物管理', 'AI匹配', '审核中心', '数据分析']
const paths = ['home', 'items', 'matches', 'review', 'analytics']
export const categories = ['待审核失物', '异常认领申请', '用户举报处理', '信息补充请求']
export const terms = ['2025-2026第二学期', '2025-2026第一学期']
export const term = ref(0)
export const weeks = computed(() =>
  term.value
    ? [
        [6, 8, 7, 11, 13, 15, 12, 14, 10, 12],
        [5, 6, 8, 9, 10, 11, 10, 12, 9, 10],
      ]
    : [
        [5, 7, 13, 12, 14, 10, 8, 14, 10, 13],
        [8, 12, 9, 7, 11, 13, 6, 13, 15, 5],
      ],
)
export const events = [
  ['王老师', '补充了失物信息：黑色双肩包', '图书馆二楼', '10:32'],
  ['系统', 'AI匹配成功：校园卡→李同学', '', '10:12'],
  ['李同学', '提交失物信息：蓝色伸缩雨伞', '南饭一楼', '09:50'],
  ['陈老师', '处理认领纠纷', '北教学楼316', '09:50'],
]
export const matches = [
  {
    name: '白色无线耳机',
    place: '北教学楼319',
    time: '10:05',
    pic: buds,
    score: 96,
    who: '孙同学',
    code: '25154B143',
    tags: ['白色', '入耳式', '无线', '右耳有轻微磨损'],
    minutes: 20,
    why: ['在相似时间段出现在失物地点附近', '历史纪录显示使用相同型号耳机', '近期多次访问失物招领系统'],
    credit: 98,
  },
  {
    name: '黑色双肩包',
    place: '图书馆二楼',
    time: '10:32',
    pic: backpack,
    score: 89,
    who: '周同学',
    code: '24153A025',
    tags: ['黑色', '双肩包', '帆布', '侧边有蓝色挂件'],
    minutes: 30,
    why: ['寻物登记地点与拾取地点相同', '描述了同款蓝色侧边挂件', '遗失时间与拾取时间相近'],
    credit: 95,
  },
  {
    name: '蓝色伸缩雨伞',
    place: '南饭一楼',
    time: '09:50',
    pic: umbrella,
    score: 84,
    who: '李同学',
    code: '25123C112',
    tags: ['蓝色', '折叠式', '伸缩', '伞柄上有姓名贴'],
    minutes: 15,
    why: ['在相同地点提交了寻物登记', '描述的伞柄标记吻合', '物品颜色和款式相同'],
    credit: 97,
  },
]
const samples = [
  ['校园卡', card],
  ['银色保温杯', bottle],
  ['运动背包', backpack],
  ['折叠伞', umbrella],
  ['蓝牙耳机', buds],
]
const sites = ['南饭一楼', '图书馆二楼', '北教学楼316', '体育馆', '学生中心', '东门']
const seed = Array.from({ length: 28 }, (_, i) => {
  const [name, pic] = samples[i % 5]
  return {
    id: 'LF-' + (1028 - i),
    name,
    pic,
    place: sites[i % 6],
    time: '0' + (9 - Math.floor(i / 10)) + ':' + String(58 - (i % 10) * 6).padStart(2, '0'),
    type: i < 13 ? 0 : i < 15 ? 1 : i < 19 ? 2 : i < 22 ? 3 : 4,
    status: i < 22 ? '待处理' : i === 25 ? '已认领' : '已发布',
    ...matches[i],
  }
})
const key = 'campus_lost_found_v1'
function initial() {
  return { items: structuredClone(seed), logs: [], drafts: {} }
}
function read() {
  try {
    return JSON.parse(localStorage.getItem(key)) || initial()
  } catch {
    return initial()
  }
}
export const db = ref(read()),
  notice = ref(''),
  modal = ref(''),
  query = ref(''),
  filter = ref(-1),
  index = ref(0),
  current = ref('LF-1028'),
  page = ref(0),
  historyMode = ref(false)
export const items = computed(() => db.value.items)
export const active = computed(() => items.value[index.value])
export const selected = computed(() => items.value.find((r) => r.id === current.value) || active.value)
export const counts = computed(() =>
  categories.map((_, i) => items.value.filter((r) => r.type === i && r.status === '待处理').length),
)
export const log = computed(() => [...db.value.logs, ...events])
export const results = computed(() =>
  items.value.filter((r) => {
    if (page.value === 3 && (historyMode.value ? r.status === '待处理' : r.status !== '待处理')) return false
    if (filter.value >= 0 && r.type !== filter.value) return false
    return [r.id, r.name, r.place, r.who, r.code, r.status, r.note]
      .join(' ')
      .toLowerCase()
      .includes(query.value.toLowerCase().trim())
  }),
)
let timer
export function toast(s) {
  notice.value = s
  clearTimeout(timer)
  timer = setTimeout(() => (notice.value = ''), 2800)
}
watch(
  db,
  (v) => {
    try {
      localStorage.setItem(key, JSON.stringify(v))
    } catch {
      toast('本次操作仅在当前页面有效')
    }
  },
  { deep: true },
)
function route() {
  page.value = Math.max(0, paths.indexOf(location.hash.slice(1)))
  modal.value = ''
  window.scrollTo(0, 0)
}
window.addEventListener('hashchange', () => {
  if (page.value !== paths.indexOf(location.hash.slice(1))) {
    filter.value = -1
    query.value = ''
    historyMode.value = false
  }
  route()
})
route()
export function go(n, f = -1, q = '') {
  query.value = q
  filter.value = f
  historyMode.value = false
  location.hash = paths[n]
  route()
}
export function open(m, r = active.value) {
  current.value = r.id
  modal.value = m
}
export function next() {
  index.value = (index.value + 1) % matches.length
}
export function record(r, action) {
  db.value.logs.unshift(['管理员', action + ' · ' + r.name, r.place, new Date().toTimeString().slice(0, 5)])
}
export function decide(r, status, note = '') {
  r.status = status
  r.reason = note
  record(r, status)
  modal.value = ''
  toast(r.name + ' · ' + status)
}
export function reset() {
  db.value = initial()
  index.value = 0
  term.value = 0
  go(0)
  toast('已恢复演示数据')
}
