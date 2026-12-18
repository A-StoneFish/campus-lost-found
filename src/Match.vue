<script setup>
import ItemArt from './ItemArt.vue'
import Hit from './Hit.vue'
import { open, active, next, index, items } from './store.js'
</script>
<template>
  <div
    class="Match -translate-x-1/2 absolute h-[364px] left-1/2 overflow-clip rounded-[24px] top-[322px] w-[584px]"
    data-id="679"
    data-name="AI智能匹配"
  >
    <div
      aria-hidden
      class="absolute backdrop-blur-[6px] pane inset-0 mix-blend-plus-lighter pointer-events-none rounded-[24px]"
    />
    <div class="absolute contents left-[254px] top-[316px]" data-id="680" data-name="更多选项">
      <div
        class="absolute border border-solid border-white h-[28px] left-[411px] pointer-events-none rounded-[100px] shadow-[0px_1px_1px_0px_#0000003d] top-[320px] w-[137px]"
        data-id="681"
        data-name="Rectangle"
      >
        <div
          aria-hidden
          class="absolute inset-0 rounded-[100px]"
          style="
            background-image:
              linear-gradient(
                180.0000099481477deg,
                rgb(255, 255, 255) 0%,
                rgb(231, 231, 231) 42%,
                rgb(251, 251, 251) 100%
              ),
              linear-gradient(
                180.0000099481477deg,
                rgb(214, 230, 255) 0%,
                rgb(166, 201, 255) 42%,
                rgb(210, 241, 247) 100%
              );
          "
        />
        <div
          class="absolute inset-0 rounded-[inherit] shadow-[inset_0px_-15px_2px_-12px_#ffffff40,inset_0px_-8px_0px_4px_#b3b3b3]"
        />
      </div>
      <div
        class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col strong justify-center leading-[0] left-[calc(50%+156px)] not-italic text-[#448dff] text-[14px] top-[333.5px] tracking-[.18em] whitespace-nowrap"
        data-id="682"
      >
        <p class="leading-[35px]">人工复核</p>
      </div>
      <div
        class="absolute h-[28px] left-[254px] overflow-clip rounded-[100px] top-[320px] w-[137px]"
        data-id="683"
        data-name="查看详情"
      >
        <div
          aria-hidden
          class="absolute bg-gradient-to-r from-[#cce3ff] inset-0 pointer-events-none rounded-[100px] to-[#3e82fe]"
        />
        <div class="absolute h-[2px] left-[20px] top-[27px] w-[74px]" data-id="684" data-name="底部高光">
          <div class="absolute inset-[-125%_-2.77%_-124.88%_-2.77%]">
            <img alt="" class="block max-w-none size-full" src="./art/img2.svg" />
          </div>
        </div>
        <div
          class="absolute flex h-[2.408px] items-center justify-center left-[44.99px] top-[-0.91px] w-[76.924px]"
          data-id="685"
        >
          <div class="flex-none rotate-[-179.32deg]">
            <div class="h-[1.493px] relative w-[76.912px]" data-name="顶部高光">
              <div class="absolute inset-[-167.4%_-2.65%_-167.32%_-2.65%]">
                <img alt="" class="block max-w-none size-full" src="./art/img3.svg" />
              </div>
            </div>
          </div>
        </div>
        <div
          class="absolute bg-gradient-to-b from-[#ffffff80] h-[28px] left-0 rounded-[100px] to-1/2 to-[#ffffff00] top-0 w-[135px]"
          data-id="686"
          data-name="整体高光"
        />
        <div
          class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col strong justify-center leading-[0] left-1/2 not-italic text-[14px] text-center text-shadow-[0.75px_0.75px_0px_#00000040] text-white top-[calc(50%-0.5px)] tracking-[.18em] whitespace-nowrap"
          data-id="687"
        >
          <p class="leading-[35px]">查看详情→</p>
        </div>
        <div
          class="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_1.06px_0px_6.91px_0px_#ffffff40,inset_0px_-3.17px_9.18px_0px_#ffffff26]"
        />
      </div>
    </div>
    <div class="absolute contents left-[256px] top-[220px]" data-id="688" data-name="匹配依据">
      <div class="absolute contents left-[257px] top-[294px]" data-id="689" data-name="依据3">
        <div class="absolute left-[257px] size-[10.062px] top-[294px]" data-id="690" data-name="icon">
          <img alt="" class="absolute block inset-0 max-w-none size-full" src="./art/imgIcon.svg" />
        </div>
        <div
          class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col medium justify-center leading-[0] left-[323px] not-italic text-[#606060] text-[10px] text-center top-[299px] tracking-[.18em] w-[94px]"
          data-id="695"
        >
          <p class="leading-[0px]">外观特征高度相似</p>
        </div>
      </div>
      <div class="absolute contents left-[257px] top-[267px]" data-id="696" data-name="依据2">
        <div class="absolute left-[257px] size-[10.062px] top-[267px]" data-id="697" data-name="icon">
          <img alt="" class="absolute block inset-0 max-w-none size-full" src="./art/imgIcon.svg" />
        </div>
        <div
          class="-translate-x-1/2 -translate-y-1/2 absolute flex h-[1.018px] items-center justify-center left-[346px] top-[271.51px] w-[140px]"
          data-id="702"
        >
          <div class="flex-none rotate-[0.42deg]">
            <div
              class="[word-break:break-word] flex flex-col medium justify-center leading-[0] not-italic relative text-[#606060] text-[10px] text-center tracking-[.18em] w-[140.004px]"
            >
              <p class="leading-[0px]">地点一致（{{ active.place }}）</p>
            </div>
          </div>
        </div>
      </div>
      <div class="absolute contents left-[257px] top-[240px]" data-id="703" data-name="依据1">
        <div
          class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col medium justify-center leading-[0] left-[334px] not-italic text-[#606060] text-[10px] text-center top-[245px] tracking-[.18em] w-[116px]"
          data-id="704"
        >
          <p class="leading-[0px]">时间接近（±{{ active.minutes }}分钟）</p>
        </div>
        <div class="absolute left-[257px] size-[10.063px] top-[240px]" data-id="705" data-name="icon">
          <img alt="" class="absolute block inset-0 max-w-none size-full" src="./art/imgIcon1.svg" />
        </div>
      </div>
      <div
        class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col semibold justify-center leading-[0] left-[256px] not-italic text-[#575757] text-[11px] top-[220px] tracking-[.05em] w-[67px]"
        data-id="710"
      >
        <p class="leading-[0px]">匹配依据</p>
      </div>
    </div>
    <div class="absolute contents left-[256px] top-[166px]" data-id="711" data-name="识别结果">
      <div class="absolute contents left-[427px] top-[186px]" data-id="712" data-name="结果4">
        <div
          class="absolute h-[15px] left-[427px] pointer-events-none rounded-[8px] top-[186px] w-[96px]"
          data-id="713"
          data-name="Rectangle"
        >
          <div aria-hidden class="absolute inset-0 rounded-[8px]">
            <div class="absolute bg-[#999] inset-0 mix-blend-darken rounded-[8px]" />
            <div
              class="absolute backdrop-blur-[23px] bg-[#ffffff4d] inset-0 mix-blend-plus-lighter rounded-[8px]"
            />
          </div>
          <div
            class="absolute inset-0 rounded-[inherit] shadow-[inset_1px_1px_0px_-0.5px_#333,inset_-1px_-1px_0px_-0.5px_#262626,inset_1px_1px_0.5px_-1px_white,inset_-1px_-1px_0.5px_-1px_white,inset_0px_0px_3px_0px_#ffffff80,inset_0px_0px_11px_0px_#f2f2f2]"
          />
        </div>
        <div
          class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col medium justify-center leading-[0] left-[476px] not-italic text-[#707070] text-[10px] text-center top-[193px] tracking-[.18em] w-[94px]"
          data-id="714"
        >
          <p class="leading-[0px]">{{ active.tags[3] }}</p>
        </div>
      </div>
      <div class="absolute contents left-[373px] top-[186px]" data-id="715" data-name="结果3">
        <div
          class="absolute h-[15px] left-[373px] pointer-events-none rounded-[8px] top-[186px] w-[42px]"
          data-id="716"
          data-name="Rectangle"
        >
          <div aria-hidden class="absolute inset-0 rounded-[8px]">
            <div class="absolute bg-[#999] inset-0 mix-blend-darken rounded-[8px]" />
            <div
              class="absolute backdrop-blur-[23px] bg-[#ffffff4d] inset-0 mix-blend-plus-lighter rounded-[8px]"
            />
          </div>
          <div
            class="absolute inset-0 rounded-[inherit] shadow-[inset_1px_1px_0px_-0.5px_#333,inset_-1px_-1px_0px_-0.5px_#262626,inset_1px_1px_0.5px_-1px_white,inset_-1px_-1px_0.5px_-1px_white,inset_0px_0px_3px_0px_#ffffff80,inset_0px_0px_11px_0px_#f2f2f2]"
          />
        </div>
        <div
          class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col medium justify-center leading-[0] left-[394px] not-italic text-[#707070] text-[10px] text-center top-[193px] tracking-[.18em] w-[38px]"
          data-id="717"
        >
          <p class="leading-[0px]">{{ active.tags[2] }}</p>
        </div>
      </div>
      <div class="absolute contents left-[310px] top-[186px]" data-id="718" data-name="结果2">
        <div
          class="absolute h-[15px] left-[310px] pointer-events-none rounded-[8px] top-[186px] w-[51px]"
          data-id="719"
          data-name="Rectangle"
        >
          <div aria-hidden class="absolute inset-0 rounded-[8px]">
            <div class="absolute bg-[#999] inset-0 mix-blend-darken rounded-[8px]" />
            <div
              class="absolute backdrop-blur-[23px] bg-[#ffffff4d] inset-0 mix-blend-plus-lighter rounded-[8px]"
            />
          </div>
          <div
            class="absolute inset-0 rounded-[inherit] shadow-[inset_1px_1px_0px_-0.5px_#333,inset_-1px_-1px_0px_-0.5px_#262626,inset_1px_1px_0.5px_-1px_white,inset_-1px_-1px_0.5px_-1px_white,inset_0px_0px_3px_0px_#ffffff80,inset_0px_0px_11px_0px_#f2f2f2]"
          />
        </div>
        <div
          class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col medium justify-center leading-[0] left-[336px] not-italic text-[#707070] text-[10px] text-center top-[193px] tracking-[.18em] w-[38px]"
          data-id="720"
        >
          <p class="leading-[0px]">{{ active.tags[1] }}</p>
        </div>
      </div>
      <div class="absolute contents left-[256px] top-[186px]" data-id="721" data-name="结果1">
        <div
          class="absolute h-[15px] left-[256px] pointer-events-none rounded-[8px] top-[186px] w-[42px]"
          data-id="722"
          data-name="Rectangle"
        >
          <div aria-hidden class="absolute inset-0 rounded-[8px]">
            <div class="absolute bg-[#999] inset-0 mix-blend-darken rounded-[8px]" />
            <div
              class="absolute backdrop-blur-[23px] bg-[#ffffff4d] inset-0 mix-blend-plus-lighter rounded-[8px]"
            />
          </div>
          <div
            class="absolute inset-0 rounded-[inherit] shadow-[inset_1px_1px_0px_-0.5px_#333,inset_-1px_-1px_0px_-0.5px_#262626,inset_1px_1px_0.5px_-1px_white,inset_-1px_-1px_0.5px_-1px_white,inset_0px_0px_3px_0px_#ffffff80,inset_0px_0px_11px_0px_#f2f2f2]"
          />
        </div>
        <div
          class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col medium justify-center leading-[0] left-[277.5px] not-italic text-[#707070] text-[10px] text-center top-[193px] tracking-[.18em] w-[27px]"
          data-id="723"
        >
          <p class="leading-[0px]">{{ active.tags[0] }}</p>
        </div>
      </div>
      <div
        class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col semibold justify-center leading-[0] left-[256px] not-italic text-[#6b6b6b] text-[11px] top-[166px] tracking-[.05em] w-[67px]"
        data-id="724"
      >
        <p class="leading-[0px]">识别结果</p>
      </div>
    </div>
    <div class="absolute contents left-[254px] top-[75px]" data-id="725" data-name="“高度匹配”">
      <div
        class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col score h-[57px] justify-center leading-[0] left-[254px] not-italic text-[#5867ff] text-[0px] top-[128.5px] w-[164px]"
        data-id="726"
      >
        <p>
          <span class="leading-[normal] text-[48px]">{{ active.score }}</span>
          <span class="leading-[normal] text-[#5867ff] text-[24px]">%</span>
        </p>
      </div>
      <div
        class="absolute h-[22px] left-[254px] pointer-events-none rounded-[24px] top-[75px] w-[70px]"
        data-id="727"
        data-name="Rectangle"
      >
        <div aria-hidden class="absolute inset-0 rounded-[24px]">
          <div class="absolute bg-[#72b394] inset-0 mix-blend-darken rounded-[24px]" />
          <div
            class="absolute backdrop-blur-[23px] bg-[#ffffff4d] inset-0 mix-blend-plus-lighter rounded-[24px]"
          />
        </div>
        <div
          class="absolute inset-0 rounded-[inherit] shadow-[inset_1px_1px_0px_-0.5px_#333,inset_-1px_-1px_0px_-0.5px_#262626,inset_1px_1px_0.5px_-1px_white,inset_-1px_-1px_0.5px_-1px_white,inset_0px_0px_3px_0px_#ffffff80,inset_0px_0px_11px_0px_#f2f2f2]"
        />
      </div>
      <div
        class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col medium justify-center leading-[0] left-[289.5px] not-italic text-[#4ec32f] text-[12px] text-center top-[86px] tracking-[.05em] w-[67px]"
        data-id="728"
      >
        <p class="leading-[0px]">{{ active.score >= 90 ? '高度匹配' : '可能匹配' }}</p>
      </div>
    </div>
    <div class="absolute contents left-[28px] top-[75px]" data-id="729" data-name="失物展示">
      <div
        class="absolute h-[273px] left-[28px] mix-blend-soft-light pointer-events-none rounded-[20px] top-[75px] w-[187px]"
        data-id="730"
        data-name="Rectangle"
      >
        <div
          aria-hidden
          class="absolute backdrop-blur-[6px] pane inset-0 mix-blend-plus-lighter rounded-[20px]"
        />
        <div
          class="absolute inset-0 rounded-[inherit] shadow-[inset_3px_3px_0.5px_-3.5px_#ffffff80,inset_2px_2px_1px_-2px_#b3b3b3,inset_-2px_-2px_1px_-2px_#b3b3b3,inset_0px_0px_0px_1px_#999,inset_0px_0px_22px_0px_#f2f2f280]"
        />
      </div>
      <div
        class="absolute h-[198px] left-[60px] top-[112px] w-[123px]"
        data-id="731"
        data-name="8ad8f85854e16420e14b3aa23f0b2a0e24b6d164bf7b9-fQYTmR 1"
      >
        <ItemArt v-if="!active.pic" :item="active" /><img
          v-else
          alt=""
          class="absolute inset-0 max-w-none object-bottom pointer-events-none size-full"
          :src="active.pic"
          :class="{ other: index > 0 }"
          :alt="active.name"
        />
      </div>
    </div>
    <div class="absolute left-[536px] size-[24px] top-[25px]" data-id="732" data-name="刷新按钮">
      <img alt="" class="absolute block inset-0 max-w-none size-full" src="./art/img8.svg" />
    </div>
    <div
      class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col heavy justify-center leading-[0] left-[28px] not-italic text-[#313131] text-[16px] top-[37.5px] tracking-[.05em] whitespace-nowrap"
      data-id="735"
    >
      <p class="leading-[35px]">AI智能匹配</p>
    </div>
    <div
      class="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_3px_3px_0.5px_-3.5px_#ffffff80,inset_2px_2px_1px_-2px_#b3b3b3,inset_-2px_-2px_1px_-2px_#b3b3b3,inset_0px_0px_0px_1px_#999,inset_0px_0px_22px_0px_#f2f2f280]"
    />
    <Hit :box="[524, 12, 48, 48]" label="下一条匹配" @click="next" />
    <Hit :box="[254, 312, 137, 44]" label="查看详情" @click="open('匹配详情')" />
    <Hit :box="[411, 312, 137, 44]" label="人工复核" @click="open('人工复核')" />
    <Hit :box="[28, 75, 187, 273]" label="查看物品" @click="open('物品详情')" />
    <span class="decision" v-if="active.status !== '待处理'">{{ active.status }}</span>
  </div>
</template>
