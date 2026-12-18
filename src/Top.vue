<script setup>
import Hit from './Hit.vue'
import { nav, page, go, open, query } from './store.js'
// The glass indicator and each button share the same bounds on the 1440px artboard.
const tabs = [
  { left: 366, width: 94 },
  { left: 469, width: 128 },
  { left: 603, width: 106 },
  { left: 714, width: 128 },
  { left: 844, width: 128 },
]
function tabBounds(i) {
  return { left: tabs[i].left + 'px', width: tabs[i].width + 'px' }
}
</script>
<template>
  <div
    class="Top -translate-x-1/2 absolute h-[120px] left-1/2 overflow-clip top-0 w-[1440px]"
    data-id="822"
    data-name="顶部导航栏"
  >
    <div class="absolute contents left-[40px] top-[33px]" data-id="823" data-name="网站标识">
      <div class="absolute left-[40px] size-[54px] top-[33px]" data-id="824" data-name="图标">
        <img alt="" class="absolute block inset-0 max-w-none size-full" src="./art/img9.svg" />
      </div>
      <div
        class="[word-break:break-word] absolute contents leading-[normal] left-[119px] not-italic top-[34px] whitespace-nowrap"
        data-id="829"
        data-name="文字"
      >
        <p class="absolute heavy left-[120px] text-[20px] text-black top-[34px]" data-id="830">
          校园失物招领·AI系统
        </p>
        <p class="absolute medium left-[119px] text-[#818ba4] text-[14px] top-[65px]" data-id="831">
          智能识别 · 精准匹配 · 高效管理
        </p>
      </div>
    </div>
    <div class="absolute contents left-[352px] top-[32px]" data-id="832" data-name="横向导航栏">
      <div
        class="absolute backdrop-blur-[4.5px] border-2 border-solid border-white h-[56px] left-[352px] rounded-[100px] shadow-[0px_36.858px_13.981px_0px_#97b0ff05,0px_20.335px_12.71px_0px_#97b0ff14,0px_8.897px_8.897px_0px_#97b0ff21,0px_2.542px_5.084px_0px_#97b0ff26] top-[32px] w-[636px]"
        data-id="833"
        style="
          background-image: linear-gradient(
            217.99053571607863deg,
            rgba(220, 228, 255, 0.4) 10.175%,
            rgba(151, 176, 255, 0.4) 60.222%,
            rgba(220, 228, 255, 0.4) 103.12%
          );
        "
        data-name="底部玻璃"
      />
      <nav class="desktopNav" aria-label="主导航">
        <span aria-hidden="true" class="navPill" :style="tabBounds(page)"></span>
        <button
          v-for="(label, i) in nav"
          :key="label"
          type="button"
          :aria-current="page === i ? 'page' : undefined"
          :style="tabBounds(i)"
          @click="go(i)"
        >
          <span aria-hidden="true" :class="['navIcon', 'navIcon-' + i]"></span>
          <span>{{ label }}</span>
        </button>
      </nav>
    </div>
    <div
      class="-translate-y-1/2 absolute h-[41px] left-[1025px] overflow-clip rounded-[24px] top-[calc(50%-0.5px)] w-[281px]"
      data-id="856"
      data-name="搜索框"
    >
      <div
        aria-hidden
        class="absolute backdrop-blur-[6px] pane inset-0 mix-blend-plus-lighter pointer-events-none rounded-[24px]"
      />
      <div class="absolute inset-[31.71%_88.97%_31.71%_5.69%]" data-id="857" data-name="Vector">
        <img alt="" class="absolute block inset-0 max-w-none size-full" src="./art/imgVector19.svg" />
      </div>
      <input
        class="search"
        aria-label="全局搜索"
        placeholder="搜索学生、成绩、作业等"
        v-model="query"
        @keydown.enter.prevent="go(1, -1, query)"
        type="search"
      />
      <div
        class="absolute h-[16px] left-[231px] pointer-events-none rounded-[24px] top-[12px] w-[26px]"
        data-id="859"
      >
        <div aria-hidden class="absolute inset-0 rounded-[24px]">
          <div class="absolute bg-[#999] inset-0 mix-blend-darken rounded-[24px]" />
          <div
            class="absolute backdrop-blur-[23px] bg-[#ffffff4d] inset-0 mix-blend-plus-lighter rounded-[24px]"
          />
        </div>
        <div
          class="absolute inset-0 rounded-[inherit] shadow-[inset_1px_1px_0px_-0.5px_#333,inset_-1px_-1px_0px_-0.5px_#262626,inset_1px_1px_0.5px_-1px_white,inset_-1px_-1px_0.5px_-1px_white,inset_0px_0px_3px_0px_#ffffff80,inset_0px_0px_11px_0px_#f2f2f2]"
        />
      </div>
      <div
        class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col digit justify-center leading-[0] left-[236px] not-italic text-[#6e6a6a] text-[11px] top-[20.5px] tracking-[.05em] whitespace-nowrap"
        data-id="860"
      >
        <p class="leading-[normal]">GO</p>
      </div>
      <div
        class="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_3px_3px_0.5px_-3.5px_#ffffff80,inset_2px_2px_1px_-2px_#b3b3b3,inset_-2px_-2px_1px_-2px_#b3b3b3,inset_0px_0px_0px_1px_#999,inset_0px_0px_22px_0px_#f2f2f280]"
      />
    </div>
    <div class="absolute contents left-[1325px] top-[39px]" data-id="861" data-name="右侧用户信息、通知">
      <div class="absolute inset-[41.67%_6.94%_42.5%_92.01%]" data-id="862" data-name="闹铃">
        <div class="absolute inset-[0_-1.67%_-1.32%_0]">
          <img alt="" class="block max-w-none size-full" src="./art/img10.svg" />
        </div>
      </div>
      <div
        class="absolute backdrop-blur-[7.5px] bg-[#f0f0f04d] border border-[#40404080] border-solid left-[1359px] rounded-[235px] shadow-[-42px_103px_31px_0px_#91919100,-27px_66px_29px_0px_#91919103,-15px_37px_24px_0px_#91919108,-7px_17px_18px_0px_#9191910a,-2px_4px_10px_0px_#9191910d] size-[41px] top-[39px]"
        data-id="863"
        data-name="人物背景"
      />
      <div class="absolute h-[39px] left-[1359px] top-[40px] w-[41px]" data-id="864" data-name="3D人物">
        <img
          alt=""
          class="absolute block inset-0 max-w-none size-full"
          height="39"
          src="./art/avatar.webp"
          width="41"
        />
      </div>
    </div>

    <Hit :box="[35, 25, 280, 70]" label="返回首页" @click="go(0)" />
    <Hit :box="[1249, 38, 45, 43]" label="搜索" @click="go(1, -1, query)" />
    <Hit :box="[1314, 37, 37, 44]" label="通知" @click="open('系统动态')" />
    <Hit :box="[1357, 37, 45, 46]" label="个人中心" @click="open('个人中心')" />
  </div>
</template>
