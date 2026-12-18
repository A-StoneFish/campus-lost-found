<script setup>
import Hit from './Hit.vue'
import { go, open, items, counts } from './store.js'
function countsDone() {
  return items.value.filter((r) => [1, 2].includes(r.type) && r.status !== '待处理').length
}
</script>
<template>
  <div
    class="Summary absolute h-[153px] left-[42px] overflow-clip top-[142px] w-[1358px]"
    data-id="772"
    data-name="四大信息总概"
  >
    <div
      class="absolute border-2 border-solid border-white h-[151px] left-[1136px] overflow-clip rounded-[24px] top-[2px] w-[222px]"
      data-id="773"
      data-name="信息4"
    >
      <div
        aria-hidden
        class="absolute backdrop-blur-[6px] pane inset-0 mix-blend-plus-lighter pointer-events-none rounded-[24px]"
      />
      <div class="absolute contents left-[18px] top-[43px]" data-id="774" data-name="icon">
        <div
          class="absolute border border-solid border-white left-[20px] pointer-events-none rounded-[12px] shadow-[0px_42px_107px_0px_#e5005c57,0px_24.721px_32.257px_0px_#e5005c30,0px_10.268px_13.398px_0px_#e5005c38,0px_3.714px_4.846px_0px_#e5005c26,0px_0px_0px_4px_#f8eaf0,0px_0px_0px_5px_white] size-[60px] top-[45px]"
          data-id="775"
        >
          <div aria-hidden class="absolute inset-0 rounded-[12px]">
            <div class="absolute bg-gradient-to-b from-[#ec585b] inset-0 rounded-[12px] to-[#e96668]" />
            <div
              class="absolute bg-size-[307.20001220703125px_307.20001220703125px] bg-top-left inset-0 mix-blend-plus-lighter opacity-40 rounded-[12px]"
              data-texture
            />
          </div>
          <div
            class="absolute inset-0 rounded-[inherit] shadow-[inset_0px_1px_18px_2px_#ffd9e8,inset_0px_1px_4px_2px_#ffd9e8]"
          />
        </div>
        <div class="absolute inset-[45.08%_71.93%_40.54%_17.12%]" data-id="776" data-name="Vector">
          <img alt="" class="absolute block inset-0 max-w-none size-full" src="./art/imgVector1.svg" />
        </div>
        <div class="absolute inset-[41.06%_76.82%_55.49%_22%]" data-id="777" data-name="Vector">
          <img alt="" class="absolute block inset-0 max-w-none size-full" src="./art/imgVector2.svg" />
        </div>
        <div class="absolute inset-[42.6%_80.21%_54.1%_17.97%]" data-id="778" data-name="Vector">
          <img alt="" class="absolute block inset-0 max-w-none size-full" src="./art/imgVector3.svg" />
        </div>
        <div class="absolute inset-[42.6%_72.79%_54.1%_25.4%]" data-id="779" data-name="Vector">
          <img alt="" class="absolute block inset-0 max-w-none size-full" src="./art/imgVector4.svg" />
        </div>
      </div>
      <div
        class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col justify-center leading-[0] left-[97px] not-italic text-[#89919f] text-[0px] top-[108.5px] whitespace-nowrap"
        data-id="780"
      >
        <p class="semibold text-[15px]">
          <span class="leading-[normal]">较昨日</span>
          <span class="leading-[normal] text-[#ff3131]">↑</span>
          <span class="leading-[normal] text-[#ff3131]">5.6%</span>
        </p>
      </div>
      <div
        class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col digit justify-center leading-[0] left-[97px] not-italic text-[#111822] text-[32px] top-[74px] whitespace-nowrap"
        data-id="781"
      >
        <p class="leading-[normal]">{{ 7 - countsDone() }}</p>
      </div>
      <div
        class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col semibold justify-center leading-[0] left-[97px] not-italic text-[#89919f] text-[16px] top-[39px] whitespace-nowrap"
        data-id="782"
      >
        <p class="leading-[normal]">异常记录</p>
      </div>
      <div
        class="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_3px_3px_0.5px_-3.5px_#ffffff80,inset_2px_2px_1px_-2px_#b3b3b3,inset_-2px_-2px_1px_-2px_#b3b3b3,inset_0px_0px_0px_1px_#999,inset_0px_0px_22px_0px_#f2f2f280]"
      />
    </div>
    <div
      class="absolute border-2 border-solid border-white h-[151px] left-[887px] overflow-clip rounded-[24px] top-[2px] w-[222px]"
      data-id="783"
      data-name="信息3"
    >
      <div
        aria-hidden
        class="absolute backdrop-blur-[6px] pane inset-0 mix-blend-plus-lighter pointer-events-none rounded-[24px]"
      />
      <div
        class="absolute border border-solid border-white left-[18px] pointer-events-none rounded-[12px] shadow-[0px_42px_107px_0px_#ff580057,0px_24.721px_32.257px_0px_#ff580030,0px_10.268px_13.398px_0px_#ff580038,0px_3.714px_4.846px_0px_#ff580026,0px_0px_0px_4px_#f1e7e0,0px_0px_0px_5px_white] size-[60px] top-[43px]"
        data-id="784"
      >
        <div aria-hidden class="absolute inset-0 rounded-[12px]">
          <div class="absolute bg-gradient-to-b from-[#ff9d6b] inset-0 rounded-[12px] to-[#f87f40]" />
          <div
            class="absolute bg-size-[307.20001220703125px_307.20001220703125px] bg-top-left inset-0 mix-blend-plus-lighter opacity-40 rounded-[12px]"
            data-texture
          />
        </div>
        <div
          class="absolute inset-0 rounded-[inherit] shadow-[inset_0px_1px_18px_2px_#ffeddb,inset_0px_1px_4px_2px_#ffeddb]"
        />
      </div>
      <div
        class="absolute inset-[calc(41.06%-0.36px)_calc(71.17%+0.85px)_calc(41.06%-0.36px)_calc(16.22%-1.35px)]"
        data-id="785"
        data-name="Vector"
      >
        <img alt="" class="absolute block inset-0 max-w-none size-full" src="./art/imgVector5.svg" />
      </div>
      <div
        class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col justify-center leading-[0] left-[97px] not-italic text-[#89919f] text-[0px] top-[108.5px] whitespace-nowrap"
        data-id="786"
      >
        <p class="semibold text-[15px]">
          <span class="leading-[normal]">较昨日</span>
          <span class="leading-[normal] text-[#3dba84]">↓0.2%</span>
        </p>
      </div>
      <div
        class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col digit justify-center leading-[0] left-[97px] not-italic text-[#111822] text-[32px] top-[74px] whitespace-nowrap"
        data-id="787"
      >
        <p class="leading-[normal]">{{ counts[0] }}</p>
      </div>
      <div
        class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col semibold justify-center leading-[0] left-[97px] not-italic text-[#89919f] text-[16px] top-[39px] whitespace-nowrap"
        data-id="788"
      >
        <p class="leading-[normal]">待审核事项</p>
      </div>
      <div
        class="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_3px_3px_0.5px_-3.5px_#ffffff80,inset_2px_2px_1px_-2px_#b3b3b3,inset_-2px_-2px_1px_-2px_#b3b3b3,inset_0px_0px_0px_1px_#999,inset_0px_0px_22px_0px_#f2f2f280]"
      />
    </div>
    <div
      class="absolute border-2 border-solid border-white h-[151px] left-[638px] overflow-clip rounded-[24px] top-[2px] w-[222px]"
      data-id="789"
      data-name="信息2"
    >
      <div
        aria-hidden
        class="absolute backdrop-blur-[6px] pane inset-0 mix-blend-plus-lighter pointer-events-none rounded-[24px]"
      />
      <div
        class="absolute border border-solid border-white left-[18px] pointer-events-none rounded-[12px] shadow-[0px_42px_107px_0px_#00e58d57,0px_24.721px_32.257px_0px_#00e58d30,0px_10.268px_13.398px_0px_#00e58d38,0px_3.714px_4.846px_0px_#00e58d26,0px_0px_0px_4px_#eaf8f2,0px_0px_0px_5px_white] size-[60px] top-[43px]"
        data-id="790"
      >
        <div aria-hidden class="absolute inset-0 rounded-[12px]">
          <div class="absolute bg-gradient-to-b from-[#00e58d] inset-0 rounded-[12px] to-[#00c278]" />
          <div
            class="absolute bg-size-[307.20001220703125px_307.20001220703125px] bg-top-left inset-0 mix-blend-plus-lighter opacity-40 rounded-[12px]"
            data-texture
          />
        </div>
        <div
          class="absolute inset-0 rounded-[inherit] shadow-[inset_0px_1px_18px_2px_#d9fff0,inset_0px_1px_4px_2px_#d9fff0]"
        />
      </div>
      <div
        class="absolute inset-[calc(40.4%-0.38px)_calc(72.07%+0.88px)_calc(40.4%-0.38px)_calc(16.67%-1.33px)]"
        data-id="791"
        data-name="Vector"
      >
        <img alt="" class="absolute block inset-0 max-w-none size-full" src="./art/imgVector6.svg" />
      </div>
      <div
        class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col justify-center leading-[0] left-[97px] not-italic text-[#89919f] text-[0px] top-[108.5px] whitespace-nowrap"
        data-id="792"
      >
        <p class="semibold text-[15px]">
          <span class="leading-[normal]">较昨日</span>
          <span class="leading-[normal] text-[#3dba84]">↑4.3%</span>
        </p>
      </div>
      <div
        class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col digit justify-center leading-[0] left-[97px] not-italic text-[#111822] text-[32px] top-[74px] whitespace-nowrap"
        data-id="793"
      >
        <p class="leading-[normal]">86%</p>
      </div>
      <div
        class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col semibold justify-center leading-[0] left-[97px] not-italic text-[#89919f] text-[16px] top-[39px] whitespace-nowrap"
        data-id="794"
      >
        <p class="leading-[normal]">匹配成功率</p>
      </div>
      <div
        class="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_3px_3px_0.5px_-3.5px_#ffffff80,inset_2px_2px_1px_-2px_#b3b3b3,inset_-2px_-2px_1px_-2px_#b3b3b3,inset_0px_0px_0px_1px_#999,inset_0px_0px_22px_0px_#f2f2f280]"
      />
    </div>
    <div
      class="absolute border-2 border-solid border-white h-[151px] left-[389px] overflow-clip rounded-[24px] top-[2px] w-[222px]"
      data-id="795"
      data-name="信息1"
    >
      <div
        aria-hidden
        class="absolute backdrop-blur-[6px] pane inset-0 mix-blend-plus-lighter pointer-events-none rounded-[24px]"
      />
      <div
        class="-translate-y-1/2 absolute contents left-[18px] top-[calc(50%-0.5px)]"
        data-id="796"
        data-name="icon"
      >
        <div class="absolute contents left-[20px] top-[45px]" data-id="797">
          <div
            class="absolute border border-solid border-white left-[20px] pointer-events-none rounded-[12px] shadow-[0px_42px_107px_0px_#57b1ff57,0px_24.721px_32.257px_0px_#57b1ff30,0px_10.268px_13.398px_0px_#57b1ff38,0px_3.714px_4.846px_0px_#57b1ff26,0px_0px_0px_4px_#e0e9f2,0px_0px_0px_5px_white] size-[60px] top-[45px]"
            data-id="798"
          >
            <div aria-hidden class="absolute inset-0 rounded-[12px]">
              <div class="absolute bg-gradient-to-b from-[#0073ff] inset-0 rounded-[12px] to-[#0da2ff]" />
              <div
                class="absolute bg-size-[307.20001220703125px_307.20001220703125px] bg-top-left inset-0 mix-blend-plus-lighter opacity-40 rounded-[12px]"
                data-texture
              />
            </div>
            <div
              class="absolute inset-0 rounded-[inherit] shadow-[inset_0px_1px_18px_2px_#d2eaff,inset_0px_1px_4px_2px_#d2eaff]"
            />
          </div>
          <div class="absolute inset-[46.38%_73.17%_48.03%_23.03%]" data-id="799" data-name="Vector">
            <img alt="" class="absolute block inset-0 max-w-none size-full" src="./art/imgVector7.svg" />
          </div>
          <div class="absolute inset-[41.72%_72.75%_42.14%_17.12%]" data-id="800" data-name="Vector">
            <img alt="" class="absolute block inset-0 max-w-none size-full" src="./art/imgVector8.svg" />
          </div>
          <div class="absolute inset-[52.59%_71.9%_42.14%_21.76%]" data-id="801" data-name="Vector">
            <img alt="" class="absolute block inset-0 max-w-none size-full" src="./art/imgVector9.svg" />
          </div>
          <div class="absolute inset-[45.45%_77.39%_53%_19.23%]" data-id="802" data-name="Vector">
            <img alt="" class="absolute block inset-0 max-w-none size-full" src="./art/imgVector10.svg" />
          </div>
          <div class="absolute inset-[48.24%_78.24%_50.21%_19.23%]" data-id="803" data-name="Vector">
            <img alt="" class="absolute block inset-0 max-w-none size-full" src="./art/imgVector11.svg" />
          </div>
        </div>
      </div>
      <div
        class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col justify-center leading-[0] left-[97px] not-italic text-[#89919f] text-[0px] top-[108.5px] whitespace-nowrap"
        data-id="804"
      >
        <p class="semibold text-[15px]">
          <span class="leading-[normal]">较昨日</span>
          <span class="leading-[normal] text-[#ff3131]">↑15.3%</span>
        </p>
      </div>
      <div
        class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col digit justify-center leading-[0] left-[97px] not-italic text-[#111822] text-[32px] top-[74px] whitespace-nowrap"
        data-id="805"
      >
        <p class="leading-[normal]">{{ items.length }}</p>
      </div>
      <div
        class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col semibold justify-center leading-[0] left-[97px] not-italic text-[#89919f] text-[16px] top-[39px] whitespace-nowrap"
        data-id="806"
      >
        <p class="leading-[normal]">今日新增失物</p>
      </div>
      <div
        class="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_3px_3px_0.5px_-3.5px_#ffffff80,inset_2px_2px_1px_-2px_#b3b3b3,inset_-2px_-2px_1px_-2px_#b3b3b3,inset_0px_0px_0px_1px_#999,inset_0px_0px_22px_0px_#f2f2f280]"
      />
    </div>
    <div class="absolute contents left-[-5px] top-[-1px]" data-id="807" data-name="左侧点缀·彩虹泡">
      <div
        class="absolute flex h-[55.839px] items-center justify-center left-[-5px] top-[80px] w-[57.067px]"
        data-id="808"
      >
        <div class="flex-none rotate-[-11.57deg]">
          <div
            class="h-[47.042px] relative rounded-[100px] shadow-[0.5px_0.5px_4px_0px_#00000040] w-[48.619px]"
            data-name="图片1 1"
          >
            <div class="absolute inset-0 overflow-hidden pointer-events-none rounded-[100px]">
              <img
                alt=""
                class="absolute h-[669.42%] left-[-44.24%] max-w-none top-[-442.49%] w-[568.65%]"
                src="./art/bubble.webp"
              />
            </div>
          </div>
        </div>
      </div>
      <div
        class="absolute h-[91px] left-[277px] rounded-[100px] shadow-[0.5px_0.5px_4px_0px_#00000040] top-[-1px] w-[94px]"
        data-id="809"
        data-name="图片1 5"
      >
        <div class="absolute inset-0 overflow-hidden pointer-events-none rounded-[100px]">
          <img
            alt=""
            class="absolute h-[669.42%] left-[-44.24%] max-w-none top-[-442.49%] w-[568.65%]"
            src="./art/bubble.webp"
          />
        </div>
      </div>
      <div
        class="absolute flex items-center justify-center left-[193px] size-[71.153px] top-[84px]"
        data-id="810"
      >
        <div class="flex-none rotate-[-18.76deg]">
          <div
            class="relative rounded-[100px] shadow-[0.5px_0.5px_4px_0px_#00000040] size-[56.092px]"
            data-name="图片1 5"
          >
            <div class="absolute inset-0 overflow-hidden pointer-events-none rounded-[100px]">
              <img
                alt=""
                class="absolute h-[487.34%] left-[-176.94%] max-w-none top-[-247.23%] w-[427.87%]"
                src="./art/bubble.webp"
              />
            </div>
          </div>
        </div>
      </div>
      <div
        class="absolute flex h-[15.568px] items-center justify-center left-[143px] top-[10px] w-[15.483px]"
        data-id="811"
      >
        <div class="flex-none rotate-[-11.57deg]">
          <div
            class="h-[13.208px] relative rounded-[100px] shadow-[0.5px_0.5px_4px_0px_#00000040] w-[13.1px]"
            data-name="图片1 6"
          >
            <div class="absolute inset-0 overflow-hidden pointer-events-none rounded-[100px]">
              <img
                alt=""
                class="absolute h-[2404.39%] left-[-592.44%] max-w-none top-[-1719.7%] w-[2128.35%]"
                src="./art/bubble.webp"
              />
            </div>
          </div>
        </div>
      </div>
      <div
        class="absolute flex h-[15.568px] items-center justify-center left-[324px] top-[111px] w-[15.483px]"
        data-id="812"
      >
        <div class="flex-none rotate-[-11.57deg]">
          <div
            class="h-[13.208px] relative rounded-[100px] shadow-[0.5px_0.5px_4px_0px_#00000040] w-[13.1px]"
            data-name="图片1 10"
          >
            <div class="absolute inset-0 overflow-hidden pointer-events-none rounded-[100px]">
              <img
                alt=""
                class="absolute h-[2404.39%] left-[-592.44%] max-w-none top-[-1719.7%] w-[2128.35%]"
                src="./art/bubble.webp"
              />
            </div>
          </div>
        </div>
      </div>
      <div
        class="absolute flex h-[15.568px] items-center justify-center left-[80px] top-[120px] w-[15.483px]"
        data-id="813"
      >
        <div class="flex-none rotate-[-11.57deg]">
          <div
            class="h-[13.208px] relative rounded-[100px] shadow-[0.5px_0.5px_4px_0px_#00000040] w-[13.1px]"
            data-name="图片1 7"
          >
            <div class="absolute inset-0 overflow-hidden pointer-events-none rounded-[100px]">
              <img
                alt=""
                class="absolute h-[2404.39%] left-[-592.44%] max-w-none top-[-1719.7%] w-[2128.35%]"
                src="./art/bubble.webp"
              />
            </div>
          </div>
        </div>
      </div>
      <div
        class="absolute flex h-[33.463px] items-center justify-center left-[55px] top-[36px] w-[33.281px]"
        data-id="814"
      >
        <div class="flex-none rotate-[-11.57deg]">
          <div
            class="h-[28.392px] relative rounded-[100px] shadow-[0.5px_0.5px_4px_0px_#00000040] w-[28.159px]"
            data-name="图片1 9"
          >
            <div class="absolute inset-0 overflow-hidden pointer-events-none rounded-[100px]">
              <img
                alt=""
                class="absolute h-[2404.39%] left-[-592.44%] max-w-none top-[-1719.7%] w-[2128.35%]"
                src="./art/bubble.webp"
              />
            </div>
          </div>
        </div>
      </div>
      <div
        class="absolute flex h-[86.415px] items-center justify-center left-[98px] top-[37px] w-[87.537px]"
        data-id="815"
      >
        <div class="flex-none rotate-[-21.63deg]">
          <div
            class="h-[66px] relative rounded-[100px] shadow-[0.5px_0.5px_4px_0px_#00000040] w-[68px]"
            data-name="图片1 2"
          >
            <div class="absolute inset-0 overflow-hidden pointer-events-none rounded-[100px]">
              <img
                alt=""
                class="absolute h-[669.42%] left-[-44.24%] max-w-none top-[-442.49%] w-[568.65%]"
                src="./art/bubble.webp"
              />
            </div>
          </div>
        </div>
      </div>
      <div
        class="absolute flex h-[49.235px] items-center justify-center left-[205px] top-[26px] w-[50.42px]"
        data-id="816"
      >
        <div class="flex-none rotate-[-9.2deg]">
          <div
            class="h-[42.724px] relative rounded-[100px] shadow-[0.5px_0.5px_4px_0px_#00000040] w-[44.156px]"
            data-name="图片1 3"
          >
            <div class="absolute inset-0 overflow-hidden pointer-events-none rounded-[100px]">
              <img
                alt=""
                class="absolute h-[669.42%] left-[-44.24%] max-w-none top-[-442.49%] w-[568.65%]"
                src="./art/bubble.webp"
              />
            </div>
          </div>
        </div>
      </div>
      <div
        class="absolute h-[48px] left-[298px] shadow-[1px_0.5px_0px_0px_#38383840] top-[23px] w-[47px]"
        data-id="817"
        data-name="image 4"
      >
        <img
          alt=""
          class="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
          src="./art/imgImage4.webp"
        />
      </div>
      <div
        class="absolute h-[39px] left-[214px] shadow-[1px_0.5px_0px_0px_#38383840] top-[101px] w-[30px]"
        data-id="818"
        data-name="image 6"
      >
        <img
          alt=""
          class="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
          src="./art/imgImage6.webp"
        />
      </div>
      <div
        class="absolute h-[36px] left-[127px] shadow-[1px_0.5px_0px_0px_#38383840] top-[62px] w-[29px]"
        data-id="819"
        data-name="image 3"
      >
        <img
          alt=""
          class="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
          src="./art/imgImage3.webp"
        />
      </div>
      <div
        class="absolute h-[15px] left-[4px] shadow-[1px_0.5px_0px_0px_#38383840] top-[101px] w-[35px]"
        data-id="820"
        data-name="image 5"
      >
        <img
          alt=""
          class="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
          src="./art/imgImage5.webp"
        />
      </div>
      <div
        class="absolute h-[15px] left-[213px] shadow-[1px_0.5px_4px_0px_#38383840] top-[42px] w-[35px]"
        data-id="821"
        data-name="image 2"
      >
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" class="absolute left-0 max-w-none size-full top-0" src="./art/imgImage2.webp" />
        </div>
      </div>
    </div>
    <Hit
      v-for="(label, i) in ['今日新增失物', '匹配成功率', '待审核事项', '异常记录']"
      :key="label"
      :label="label"
      :box="[389 + i * 249, 2, 222, 151]"
      @click="i === 3 ? open('异常记录') : go([1, 4, 3][i], i === 2 ? 0 : -1)"
    />
  </div>
</template>
