<script setup>
import { ref, watch, nextTick } from 'vue'
import { X, ArrowRight } from 'lucide-vue-next'
import ItemArt from './ItemArt.vue'
import {
  modal,
  open,
  db,
  items,
  selected as r,
  decide,
  log,
  reset,
  toast,
  record,
  go,
  categories,
  notice,
} from './store.js'
const dlg = ref(),
  name = ref(''),
  place = ref(''),
  note = ref(''),
  action = ref(''),
  reply = ref('')
const options = [
  ['已发布', '已驳回'],
  ['已认领', '已驳回'],
  ['举报成立', '举报驳回'],
  ['已补充', '已驳回'],
]
const prompts = [
  '核对物品特征、拾取时间和地点，决定是否发布。',
  '申请人描述与拾物记录存在差异，请核对归属。',
  '收到重复发布举报，请核对登记信息。',
  '用户希望补充物品细节，请记录核实后的特征。',
]
watch(modal, async (value) => {
  if (!value) {
    dlg.value.close()
    return
  }
  notice.value = ''
  name.value = place.value = note.value = ''
  action.value = r.value.who ? '已确认' : (options[r.value.type] || ['已认领'])[0]
  reply.value = db.value.drafts[r.value.id] || ''
  await nextTick()
  if (!dlg.value.open) dlg.value.showModal()
  dlg.value.scrollTop = 0
  dlg.value.querySelector('input,textarea,select')?.focus()
})
function add() {
  if (!name.value.trim() || !place.value.trim()) return toast('请填写物品名称和地点')
  const item = {
    name: name.value.trim(),
    place: place.value.trim(),
    id: 'LF-' + (1001 + items.value.length),
    time: new Date().toTimeString().slice(0, 5),
    note: note.value.trim(),
    type: 0,
    status: '待处理',
  }
  items.value.push(item)
  record(item, '登记失物')
  go(1, -1, item.id)
  toast('已登记，等待审核')
}
function submit() {
  const status = modal.value === '确认匹配' ? '已确认' : modal.value === '排除匹配' ? '已排除' : action.value
  if ((status.includes('驳回') || status === '已补充') && !note.value.trim()) return toast('请填写处理说明')
  if (status === '已补充') r.value.note = note.value.trim()
  decide(r.value, status, note.value.trim())
}
function saveDraft() {
  db.value.drafts[r.value.id] = reply.value
  modal.value = ''
  toast('草稿已保存')
}
</script>
<template>
  <dialog ref="dlg" aria-labelledby="panel-title" @cancel.prevent="modal = ''" @click.self="modal = ''">
    <article v-if="modal" :key="modal">
      <p v-if="notice" role="alert">{{ notice }}</p>
      <header>
        <h2 id="panel-title">{{ modal }}</h2>
        <button aria-label="关闭" @click="modal = ''"><X /></button>
      </header>
      <template v-if="modal === '个人中心'">
        <div class="profile">
          <img src="./art/avatar.webp" width="52" alt="" />校园管理员 <em>演示账号</em>
        </div>
        <p>
          这是一个前端交互作品。AI
          匹配与身份信息均为示例，操作仅保存在当前浏览器，不会联系真实用户。请勿录入真实个人信息。
        </p>
        <button class="soft" @click="modal = '恢复初始演示'">恢复初始演示</button></template
      >
      <template v-else-if="modal === '恢复初始演示'"
        ><p>将清除本浏览器中的新增登记、复核记录及私信草稿，恢复初始首页。</p>
        <footer>
          <button @click="modal = ''">取消</button><button class="blue" @click="reset">确认恢复</button>
        </footer></template
      >
      <template v-else-if="modal === '系统动态'"
        ><section class="event" v-for="(a, i) in log" :key="i">
          <small>{{ a[3] }}　{{ a[0] }}　{{ a[2] }}</small
          >{{ a[1] }}
        </section></template
      >
      <template v-else-if="modal === '异常记录'"
        ><p>认领争议及用户举报 · 含 1 条已归档记录</p>
        <button
          class="event"
          v-for="q in items.filter((q) => [1, 2].includes(q.type) && q.status === '待处理')"
          :key="q.id"
          @click="open('人工复核', q)"
        >
          {{ q.name }}　{{ q.id }}<small>{{ categories[q.type] }} · {{ q.place }}</small>
        </button>
        <section class="event">认领纠纷 · 北教学楼316<small>陈老师 · 已归档</small></section></template
      >
      <form v-else-if="modal === '登记失物'" @submit.prevent="add">
        <label>物品名称<input required maxlength="16" v-model="name" placeholder="例如 白色充电盒" /></label>
        <label
          >拾取地点<input required maxlength="16" v-model="place" placeholder="楼栋、楼层或教室"
        /></label>
        <label
          >物品特征<textarea maxlength="150" v-model="note" placeholder="颜色、款式、特殊标记等"></textarea>
        </label>
        <footer><small>仅供演示，请使用虚构信息</small><button class="blue">提交登记</button></footer>
      </form>
      <template v-else-if="modal === '电话联系'"
        ><p>{{ r.who }} · {{ r.code }}</p>
        <p>演示账号不提供真实号码，可在后台私信中起草核对消息。</p>
        <button class="blue" @click="modal = '后台私信'">起草私信</button></template
      >
      <template v-else-if="modal === '后台私信'"
        ><label
          >致 {{ r.who }} · {{ r.name
          }}<textarea
            maxlength="250"
            v-model="reply"
            placeholder="请描述遗失物品的独有特征，以便核实。"
          ></textarea>
        </label>
        <footer>
          <small>仅保存至本机，不发送</small
          ><button
            class="blue"
            @click="saveDraft"
          >
            保存草稿
          </button>
        </footer></template
      >
      <template v-else>
        <div class="profile">
          <span class="thumb"><ItemArt :item="r" /></span>
          <div>
            <h3>{{ r.name }}</h3>
            <small>{{ r.id }} · {{ r.place }} · {{ r.time }}</small>
          </div>
          <em>{{ r.status }}</em>
        </div>
        <p v-if="r.note">{{ r.note }}</p>
        <template v-if="r.who"
          ><h3>
            候选失主　{{ r.who }}　<span class="link">{{ r.score }}% 匹配</span>
          </h3>
          <p>{{ r.tags.join(' · ') }}</p>
          <p>时间相差不超过 {{ r.minutes }} 分钟，地点一致，外观特征相似。</p>
          <small>模拟匹配结果，仅作为线索。请核对未公开的物品细节后再确认。</small></template
        >
        <p v-else>{{ prompts[r.type] || '已登记物品' }}</p>
        <p v-if="r.reason">上次处理说明　{{ r.reason }}</p>
        <form v-if="['人工复核', '确认匹配', '排除匹配'].includes(modal)" @submit.prevent="submit">
          <label v-if="modal === '人工复核'"
            >处理结果<select v-model="action">
              <option
                v-for="opt in r.who ? ['已确认', '已排除', '待处理'] : options[r.type] || ['已认领']"
                :key="opt"
              >
                {{ opt }}
              </option>
            </select></label
          >
          <p v-else>确定{{ modal === '确认匹配' ? '确认' : '排除' }}这位候选失主吗？</p>
          <label
            >处理说明<textarea
              v-model="note"
              maxlength="180"
              placeholder="记录核对依据或待补充信息"
            ></textarea>
          </label>
          <footer>
            <button type="button" @click="modal = ''">取消</button><button class="blue">提交结果</button>
          </footer>
        </form>
        <footer v-else>
          <button @click="modal = ''">返回</button
          ><button
            v-if="r.who || r.status === '待处理' || r.status === '已发布'"
            class="blue"
            @click="modal = '人工复核'"
          >
            人工复核<ArrowRight />
          </button>
        </footer>
      </template>
    </article>
  </dialog>
</template>
