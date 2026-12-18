<script setup>
import Hit from './Hit.vue'
import { open, log, db } from './store.js'
</script>
<template>
  <div
    class="Feed -translate-x-1/2 absolute h-[264px] left-[calc(50%+346px)] overflow-clip rounded-[24px] top-[710px] w-[668px]"
    data-id="455"
    data-name="系统动态"
  >
    <div
      aria-hidden
      class="absolute backdrop-blur-[6px] pane inset-0 mix-blend-plus-lighter pointer-events-none rounded-[24px]"
    />
    <div class="absolute h-[97px] left-[28px] top-[106px] w-[608px]" data-id="456" data-name="分割线">
      <div class="absolute inset-[-0.52%_0_0_0]">
        <img alt="" class="block max-w-none size-full" src="./art/img1.svg" />
      </div>
    </div>
    <div
      class="absolute contents left-[29px] top-[211px]"
      v-if="!db.logs.length"
      data-id="460"
      data-name="动态4"
    >
      <div class="absolute inset-[83.33%_35.78%_13.26%_63.17%]" data-id="461">
        <div class="absolute inset-[-2.78%_-3.57%]">
          <img alt="" class="block max-w-none size-full" src="./art/imgGroup54.svg" />
        </div>
      </div>
      <div
        class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col semibold justify-center leading-[0] left-[74px] not-italic text-[#575757] text-[0px] top-[223px] tracking-[.05em] w-[562px]"
        data-id="464"
      >
        <p class="whitespace-pre-wrap text-[11px]">
          <span class="text-[14px] text-[#414040]">陈老师</span
          ><span class="text-[#7c7c7c]">处理认领纠纷</span><span>北教学楼316</span><span>09:50</span>
        </p>
      </div>
      <div
        class="absolute h-[27px] left-[29px] top-[211px] w-[30px]"
        data-id="465"
        data-name="retouch_2026050401452979 2"
      >
        <img
          alt=""
          class="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
          src="./art/imgRetouch20260504014529792.webp"
        />
      </div>
    </div>
    <div
      class="absolute contents left-[28px] top-[165px]"
      v-if="!db.logs.length"
      data-id="466"
      data-name="动态3"
    >
      <div
        class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col semibold justify-center leading-[0] left-[74px] not-italic text-[#575757] text-[0px] top-[176px] tracking-[.05em] w-[562px]"
        data-id="467"
      >
        <p class="whitespace-pre-wrap text-[11px]">
          <span class="text-[14px] text-[#414040]">李同学</span
          ><span class="text-[#7c7c7c]">提交失物信息：蓝色伸缩雨伞</span><span>南饭一楼</span
          ><span>09:50</span>
        </p>
      </div>
      <div class="absolute inset-[65.53%_35.78%_31.06%_63.17%]" data-id="468">
        <div class="absolute inset-[-2.78%_-3.57%]">
          <img alt="" class="block max-w-none size-full" src="./art/imgGroup54.svg" />
        </div>
      </div>
      <div
        class="absolute h-[26px] left-[28px] top-[165px] w-[32px]"
        data-id="471"
        data-name="retouch_2026050401434571 1"
      >
        <img
          alt=""
          class="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
          src="./art/imgRetouch20260504014345711.webp"
        />
      </div>
    </div>
    <div
      class="absolute contents left-[29px] top-[118px]"
      v-if="!db.logs.length"
      data-id="472"
      data-name="动态2"
    >
      <div
        class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col semibold justify-center leading-[0] left-[74px] not-italic text-[#575757] text-[0px] top-[129px] tracking-[.05em] w-[562px]"
        data-id="473"
      >
        <p class="whitespace-pre-wrap text-[11px]">
          <span class="text-[14px] text-[#414040]">系统</span
          ><span class="text-[#7c7c7c]">AI匹配成功：校园卡→李同学</span><span></span><span>10:12</span>
        </p>
      </div>
      <div
        class="absolute h-[27px] left-[29px] top-[118px] w-[29px]"
        data-id="474"
        data-name="retouch_2026050401424221 1"
      >
        <img
          alt=""
          class="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
          src="./art/imgRetouch20260504014242211.webp"
        />
      </div>
    </div>
    <div
      class="absolute contents left-[29px] top-[71px]"
      v-if="!db.logs.length"
      data-id="475"
      data-name="动态1"
    >
      <div class="absolute inset-[29.92%_35.78%_66.67%_63.17%]" data-id="476">
        <div class="absolute inset-[-2.78%_-3.57%]">
          <img alt="" class="block max-w-none size-full" src="./art/imgGroup52.svg" />
        </div>
      </div>
      <div
        class="absolute h-[27px] left-[29px] top-[71px] w-[30px]"
        data-id="479"
        data-name="retouch_2026050401452979 1"
      >
        <img
          alt=""
          class="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
          src="./art/imgRetouch20260504014529792.webp"
        />
      </div>
      <div
        class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col semibold justify-center leading-[0] left-[74px] not-italic text-[#575757] text-[0px] top-[82px] tracking-[.05em] w-[562px]"
        data-id="480"
      >
        <p class="whitespace-pre-wrap text-[11px]">
          <span class="text-[14px] text-[#414040]">王老师</span
          ><span class="text-[#7c7c7c]">补充了失物信息：黑色双肩包</span><span>图书馆二楼</span
          ><span>10:32</span>
        </p>
      </div>
    </div>
    <div class="absolute contents left-[542px] top-[29px]" data-id="481" data-name="查看全部">
      <div
        class="absolute h-[18px] left-[542px] rounded-[100px] top-[29px] w-[96px]"
        data-id="482"
        style="
          background-image: url('data:image/svg+xml;utf8,&lt;svg viewBox=%270 0 96 18%27 xmlns=%27http://www.w3.org/2000/svg%27 preserveAspectRatio=%27none%27&gt;&lt;rect x=%270%27 y=%270%27 height=%27100%%27 width=%27100%%27 fill=%27url(%23grad)%27 opacity=%270.5%27/&gt;&lt;defs&gt;&lt;radialGradient id=%27grad%27 gradientUnits=%27userSpaceOnUse%27 cx=%270%27 cy=%270%27 r=%2710%27 gradientTransform=%27matrix(-2.4545 2.0316e-12 -2.8133e-13 -20.25 96 9)%27&gt;&lt;stop stop-color=%27rgba(15,239,254,1)%27 offset=%270%27/&gt;&lt;stop stop-color=%27rgba(8,192,252,1)%27 offset=%270.5%27/&gt;&lt;stop stop-color=%27rgba(0,145,250,1)%27 offset=%271%27/&gt;&lt;/radialGradient&gt;&lt;/defs&gt;&lt;/svg&gt;');
        "
        data-name="Rectangle"
      />
      <div
        class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col strong h-[16px] justify-center leading-[0] left-[calc(50%+256.5px)] not-italic text-[11px] text-center text-white top-[38px] tracking-[.18em] w-[91px]"
        data-id="483"
      >
        <p class="leading-[0px]">查看全部→</p>
      </div>
    </div>
    <div
      class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col heavy justify-center leading-[0] left-[28px] not-italic text-[#313131] text-[16px] top-[37.5px] tracking-[.05em] whitespace-nowrap"
      data-id="484"
    >
      <p class="leading-[35px]">系统动态</p>
    </div>
    <div
      class="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_3px_3px_0.5px_-3.5px_#ffffff80,inset_2px_2px_1px_-2px_#b3b3b3,inset_-2px_-2px_1px_-2px_#b3b3b3,inset_0px_0px_0px_1px_#999,inset_0px_0px_22px_0px_#f2f2f280]"
    />
    <div v-if="db.logs.length" class="newLog">
      <div v-for="(row, i) in log.slice(0, 4)" :key="i">
        <img src="./art/imgRetouch20260504014529792.webp" width="28" alt="" /><b>{{ row[0] }}</b
        ><span>{{ row[1] }}</span
        ><span>{{ row[2] }}</span
        ><span>{{ row[3] }}</span>
      </div>
    </div>
    <Hit :box="[534, 18, 110, 40]" label="查看全部动态" @click="open('系统动态')" />
    <Hit
      v-for="i in 4"
      :key="i"
      :box="[22, 60 + 48 * (i - 1), 624, 45]"
      :label="log[i - 1][1]"
      @click="open('系统动态')"
    />
  </div>
</template>
