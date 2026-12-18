<script setup>
import Hit from './Hit.vue'
import { items, term, terms, weeks } from './store.js'
import { ref } from 'vue'
const focus = ref(-1)
</script>
<template>
  <div
    class="Trend absolute h-[264px] left-[40px] overflow-clip rounded-[24px] top-[710px] w-[668px]"
    data-id="485"
    data-name="数据趋势"
  >
    <div
      aria-hidden
      class="absolute backdrop-blur-[6px] pane inset-0 mix-blend-plus-lighter pointer-events-none rounded-[24px]"
    />
    <div
      class="absolute content-center flex flex-wrap gap-[0px_8px] items-center justify-center left-[30px] overflow-clip px-[8px] top-[63px]"
      data-id="486"
      data-name="图例"
    >
      <div
        class="content-stretch flex gap-[4px] items-center overflow-clip p-[4px] relative shrink-0"
        data-id="487"
        data-name="Legend"
      >
        <div class="relative shrink-0 size-[16px]" data-id="488" data-name="LegendNode">
          <div
            class="absolute bg-[#8979ff] h-[2px] left-0 top-[7px] w-[16px]"
            data-id="489"
            data-name="Line"
          />
          <div class="absolute left-[8px] size-px top-[8px]" data-id="490" data-name="basicNode">
            <div class="absolute inset-[-800%_-700%_-700%_-800%]">
              <img alt="" class="block max-w-none size-full" src="./art/imgBasicNode.svg" />
            </div>
          </div>
        </div>
        <p
          class="[word-break:break-word] font-normal leading-[normal] not-italic relative shrink-0 text-[#000000b3] text-[12px] whitespace-nowrap"
          data-id="493"
        >
          新增失物
        </p>
      </div>
      <div
        class="content-stretch flex gap-[4px] items-center overflow-clip p-[4px] relative shrink-0"
        data-id="494"
        data-name="Legend"
      >
        <div class="relative shrink-0 size-[16px]" data-id="495" data-name="LegendNode">
          <div
            class="absolute bg-[#ff928a] h-[2px] left-0 top-[7px] w-[16px]"
            data-id="496"
            data-name="Line"
          />
          <div class="absolute left-[8px] size-px top-[8px]" data-id="497" data-name="basicNode">
            <div class="absolute inset-[-800%_-700%_-700%_-800%]">
              <img alt="" class="block max-w-none size-full" src="./art/imgBasicNode1.svg" />
            </div>
          </div>
        </div>
        <p
          class="[word-break:break-word] font-normal leading-[normal] not-italic relative shrink-0 text-[#000000b3] text-[12px] whitespace-nowrap"
          data-id="500"
        >
          成功认领
        </p>
      </div>
    </div>
    <div
      class="absolute content-stretch flex flex-col h-[161px] items-start left-[30px] top-[87px] w-[599px]"
      v-show="!term"
      data-id="501"
      data-name="图标"
    >
      <div
        class="content-stretch flex flex-[1_0_0] items-center mb-[-2px] min-h-px relative w-full"
        data-id="502"
        data-name="MainChart"
      >
        <div
          class="[word-break:break-word] content-stretch flex flex-col font-normal h-full items-end justify-between leading-[normal] not-italic px-[4px] relative shrink-0 text-[#000000b3] text-[12px] whitespace-nowrap"
          data-id="503"
          data-name="纵坐标轴"
        >
          <p class="relative shrink-0" data-id="504">20</p>
          <p class="relative shrink-0" data-id="505">16</p>
          <p class="relative shrink-0" data-id="506">12</p>
          <p class="relative shrink-0" data-id="507">8</p>
          <p class="relative shrink-0" data-id="508">4</p>
        </div>
        <div class="flex-[1_0_0] h-full min-w-px relative" data-id="509" data-name="折线">
          <div
            class="absolute content-stretch flex flex-col inset-0 items-start justify-between px-px py-[6px]"
            data-id="510"
            data-name="xLines"
          >
            <div class="h-0 relative shrink-0 w-full" data-id="511" data-name="Line">
              <div class="absolute inset-[-1px_0.17%_0_0]">
                <img alt="" class="block max-w-none size-full" src="./art/imgLine.svg" />
              </div>
            </div>
            <div class="h-0 relative shrink-0 w-full" data-id="512" data-name="Line">
              <div class="absolute inset-[-1px_0.17%_0_0]">
                <img alt="" class="block max-w-none size-full" src="./art/imgLine.svg" />
              </div>
            </div>
            <div class="h-0 relative shrink-0 w-full" data-id="513" data-name="Line">
              <div class="absolute inset-[-1px_0.17%_0_0]">
                <img alt="" class="block max-w-none size-full" src="./art/imgLine.svg" />
              </div>
            </div>
            <div class="h-0 relative shrink-0 w-full" data-id="514" data-name="Line">
              <div class="absolute inset-[-1px_0.17%_0_0]">
                <img alt="" class="block max-w-none size-full" src="./art/imgLine.svg" />
              </div>
            </div>
            <div class="h-0 relative shrink-0 w-full" data-id="515" data-name="Line">
              <div class="absolute inset-[-1px_0.17%_0_0]">
                <img alt="" class="block max-w-none size-full" src="./art/imgLine.svg" />
              </div>
            </div>
          </div>
          <div
            class="absolute content-stretch flex inset-0 items-start justify-between px-px py-[6px]"
            data-id="516"
            data-name="yLines"
          >
            <div
              class="flex h-full items-center justify-center relative shrink-0 w-0"
              data-id="517"
              style="container-type: size"
            >
              <div class="-rotate-90 flex-none w-[100cqh]">
                <div class="h-0 relative w-full" data-name="Line">
                  <div class="absolute inset-[-1px_0_0_0]">
                    <img alt="" class="block max-w-none size-full" src="./art/imgLine1.svg" />
                  </div>
                </div>
              </div>
            </div>
            <div
              class="flex h-full items-center justify-center relative shrink-0 w-0"
              data-id="518"
              style="container-type: size"
            >
              <div class="-rotate-90 flex-none w-[100cqh]">
                <div class="h-0 relative w-full" data-name="Line">
                  <div class="absolute inset-[-1px_0_0_0]">
                    <img alt="" class="block max-w-none size-full" src="./art/imgLine1.svg" />
                  </div>
                </div>
              </div>
            </div>
            <div
              class="flex h-full items-center justify-center relative shrink-0 w-0"
              data-id="519"
              style="container-type: size"
            >
              <div class="-rotate-90 flex-none w-[100cqh]">
                <div class="h-0 relative w-full" data-name="Line">
                  <div class="absolute inset-[-1px_0_0_0]">
                    <img alt="" class="block max-w-none size-full" src="./art/imgLine1.svg" />
                  </div>
                </div>
              </div>
            </div>
            <div
              class="flex h-full items-center justify-center relative shrink-0 w-0"
              data-id="520"
              style="container-type: size"
            >
              <div class="-rotate-90 flex-none w-[100cqh]">
                <div class="h-0 relative w-full" data-name="Line">
                  <div class="absolute inset-[-1px_0_0_0]">
                    <img alt="" class="block max-w-none size-full" src="./art/imgLine1.svg" />
                  </div>
                </div>
              </div>
            </div>
            <div
              class="flex h-full items-center justify-center relative shrink-0 w-0"
              data-id="521"
              style="container-type: size"
            >
              <div class="-rotate-90 flex-none w-[100cqh]">
                <div class="h-0 relative w-full" data-name="Line">
                  <div class="absolute inset-[-1px_0_0_0]">
                    <img alt="" class="block max-w-none size-full" src="./art/imgLine1.svg" />
                  </div>
                </div>
              </div>
            </div>
            <div
              class="flex h-full items-center justify-center relative shrink-0 w-0"
              data-id="522"
              style="container-type: size"
            >
              <div class="-rotate-90 flex-none w-[100cqh]">
                <div class="h-0 relative w-full" data-name="Line">
                  <div class="absolute inset-[-1px_0_0_0]">
                    <img alt="" class="block max-w-none size-full" src="./art/imgLine1.svg" />
                  </div>
                </div>
              </div>
            </div>
            <div
              class="flex h-full items-center justify-center relative shrink-0 w-0"
              data-id="523"
              style="container-type: size"
            >
              <div class="-rotate-90 flex-none w-[100cqh]">
                <div class="h-0 relative w-full" data-name="Line">
                  <div class="absolute inset-[-1px_0_0_0]">
                    <img alt="" class="block max-w-none size-full" src="./art/imgLine1.svg" />
                  </div>
                </div>
              </div>
            </div>
            <div
              class="flex h-full items-center justify-center relative shrink-0 w-0"
              data-id="524"
              style="container-type: size"
            >
              <div class="-rotate-90 flex-none w-[100cqh]">
                <div class="h-0 relative w-full" data-name="Line">
                  <div class="absolute inset-[-1px_0_0_0]">
                    <img alt="" class="block max-w-none size-full" src="./art/imgLine1.svg" />
                  </div>
                </div>
              </div>
            </div>
            <div
              class="flex h-full items-center justify-center relative shrink-0 w-0"
              data-id="525"
              style="container-type: size"
            >
              <div class="-rotate-90 flex-none w-[100cqh]">
                <div class="h-0 relative w-full" data-name="Line">
                  <div class="absolute inset-[-1px_0_0_0]">
                    <img alt="" class="block max-w-none size-full" src="./art/imgLine1.svg" />
                  </div>
                </div>
              </div>
            </div>
            <div
              class="flex h-full items-center justify-center relative shrink-0 w-0"
              data-id="526"
              style="container-type: size"
            >
              <div class="-rotate-90 flex-none w-[100cqh]">
                <div class="h-0 relative w-full" data-name="Line">
                  <div class="absolute inset-[-1px_0_0_0]">
                    <img alt="" class="block max-w-none size-full" src="./art/imgLine1.svg" />
                  </div>
                </div>
              </div>
            </div>
            <div
              class="flex h-full items-center justify-center relative shrink-0 w-0"
              data-id="527"
              style="container-type: size"
            >
              <div class="-rotate-90 flex-none w-[100cqh]">
                <div class="h-0 relative w-full" data-name="Line">
                  <div class="absolute inset-[-1px_0_0_0]">
                    <img alt="" class="block max-w-none size-full" src="./art/imgLine1.svg" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="absolute inset-[7px_0]" data-id="528" data-name="LineArea">
            <div class="absolute contents inset-[31.25%_4.82%_5.91%_5%]" data-id="529" data-name="LineGroup1">
              <div class="absolute inset-[31.25%_5%_6.25%_5%]" data-id="530" data-name="singleLine1">
                <div class="absolute inset-[-12.06%_-3.56%_-34.53%_-3.54%]">
                  <img alt="" class="block max-w-none size-full" src="./art/imgSingleLine1.svg" />
                </div>
              </div>
              <div
                class="absolute contents inset-[31.25%_4.82%_5.91%_5%]"
                data-id="531"
                data-name="LineNodes1"
              >
                <div
                  class="absolute bottom-[24.66%] left-[5%] right-[94.82%] top-3/4"
                  data-id="532"
                  data-name="basicNode"
                >
                  <div class="absolute left-[-8px] size-[16px] top-[-8px]" data-id="533" data-name="ripple">
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgRipple.svg"
                    />
                  </div>
                  <div
                    class="absolute left-[-4px] size-[8px] top-[-4px]"
                    data-id="534"
                    data-name="EllipseFill"
                  >
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgEllipseFill.svg"
                    />
                  </div>
                </div>
                <div
                  class="absolute bottom-[49.66%] left-[15%] right-[84.82%] top-1/2"
                  data-id="535"
                  data-name="basicNode"
                >
                  <div class="absolute left-[-8px] size-[16px] top-[-8px]" data-id="536" data-name="ripple">
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgRipple.svg"
                    />
                  </div>
                  <div
                    class="absolute left-[-4px] size-[8px] top-[-4px]"
                    data-id="537"
                    data-name="EllipseFill"
                  >
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgEllipseFill.svg"
                    />
                  </div>
                </div>
                <div
                  class="absolute bottom-[30.91%] left-1/4 right-[74.82%] top-[68.75%]"
                  data-id="538"
                  data-name="basicNode"
                >
                  <div class="absolute left-[-8px] size-[16px] top-[-8px]" data-id="539" data-name="ripple">
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgRipple.svg"
                    />
                  </div>
                  <div
                    class="absolute left-[-4px] size-[8px] top-[-4px]"
                    data-id="540"
                    data-name="EllipseFill"
                  >
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgEllipseFill.svg"
                    />
                  </div>
                </div>
                <div class="absolute inset-[81.25%_64.82%_18.41%_35%]" data-id="541" data-name="basicNode">
                  <div class="absolute left-[-8px] size-[16px] top-[-8px]" data-id="542" data-name="ripple">
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgRipple.svg"
                    />
                  </div>
                  <div
                    class="absolute left-[-4px] size-[8px] top-[-4px]"
                    data-id="543"
                    data-name="EllipseFill"
                  >
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgEllipseFill.svg"
                    />
                  </div>
                </div>
                <div class="absolute inset-[56.25%_54.82%_43.41%_45%]" data-id="544" data-name="basicNode">
                  <div class="absolute left-[-8px] size-[16px] top-[-8px]" data-id="545" data-name="ripple">
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgRipple.svg"
                    />
                  </div>
                  <div
                    class="absolute left-[-4px] size-[8px] top-[-4px]"
                    data-id="546"
                    data-name="EllipseFill"
                  >
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgEllipseFill.svg"
                    />
                  </div>
                </div>
                <div class="absolute inset-[43.75%_44.82%_55.91%_55%]" data-id="547" data-name="basicNode">
                  <div class="absolute left-[-8px] size-[16px] top-[-8px]" data-id="548" data-name="ripple">
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgRipple.svg"
                    />
                  </div>
                  <div
                    class="absolute left-[-4px] size-[8px] top-[-4px]"
                    data-id="549"
                    data-name="EllipseFill"
                  >
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgEllipseFill.svg"
                    />
                  </div>
                </div>
                <div class="absolute inset-[87.5%_34.82%_12.16%_65%]" data-id="550" data-name="basicNode">
                  <div class="absolute left-[-8px] size-[16px] top-[-8px]" data-id="551" data-name="ripple">
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgRipple.svg"
                    />
                  </div>
                  <div
                    class="absolute left-[-4px] size-[8px] top-[-4px]"
                    data-id="552"
                    data-name="EllipseFill"
                  >
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgEllipseFill.svg"
                    />
                  </div>
                </div>
                <div
                  class="absolute bottom-[55.91%] left-3/4 right-[24.82%] top-[43.75%]"
                  data-id="553"
                  data-name="basicNode"
                >
                  <div class="absolute left-[-8px] size-[16px] top-[-8px]" data-id="554" data-name="ripple">
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgRipple.svg"
                    />
                  </div>
                  <div
                    class="absolute left-[-4px] size-[8px] top-[-4px]"
                    data-id="555"
                    data-name="EllipseFill"
                  >
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgEllipseFill.svg"
                    />
                  </div>
                </div>
                <div class="absolute inset-[31.25%_14.82%_68.41%_85%]" data-id="556" data-name="basicNode">
                  <div class="absolute left-[-8px] size-[16px] top-[-8px]" data-id="557" data-name="ripple">
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgRipple.svg"
                    />
                  </div>
                  <div
                    class="absolute left-[-4px] size-[8px] top-[-4px]"
                    data-id="558"
                    data-name="EllipseFill"
                  >
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgEllipseFill.svg"
                    />
                  </div>
                </div>
                <div class="absolute inset-[93.75%_4.82%_5.91%_95%]" data-id="559" data-name="basicNode">
                  <div class="absolute left-[-8px] size-[16px] top-[-8px]" data-id="560" data-name="ripple">
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgRipple.svg"
                    />
                  </div>
                  <div
                    class="absolute left-[-4px] size-[8px] top-[-4px]"
                    data-id="561"
                    data-name="EllipseFill"
                  >
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgEllipseFill.svg"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="absolute contents inset-[31.25%_4.82%_5.91%_5%]" data-id="562" data-name="LineGroup0">
              <div class="absolute inset-[31.25%_5%_6.25%_5%]" data-id="563" data-name="singleLine0">
                <div class="absolute inset-[-12.06%_-3.53%_-34.91%_-3.49%]">
                  <img alt="" class="block max-w-none size-full" src="./art/imgSingleLine0.svg" />
                </div>
              </div>
              <div
                class="absolute contents inset-[31.25%_4.82%_5.91%_5%]"
                data-id="564"
                data-name="LineNodes0"
              >
                <div class="absolute inset-[93.75%_94.82%_5.91%_5%]" data-id="565" data-name="basicNode">
                  <div class="absolute left-[-8px] size-[16px] top-[-8px]" data-id="566" data-name="ripple">
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgRipple1.svg"
                    />
                  </div>
                  <div
                    class="absolute left-[-4px] size-[8px] top-[-4px]"
                    data-id="567"
                    data-name="EllipseFill"
                  >
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgEllipseFill1.svg"
                    />
                  </div>
                </div>
                <div class="absolute inset-[81.25%_84.82%_18.41%_15%]" data-id="568" data-name="basicNode">
                  <div class="absolute left-[-8px] size-[16px] top-[-8px]" data-id="569" data-name="ripple">
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgRipple1.svg"
                    />
                  </div>
                  <div
                    class="absolute left-[-4px] size-[8px] top-[-4px]"
                    data-id="570"
                    data-name="EllipseFill"
                  >
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgEllipseFill1.svg"
                    />
                  </div>
                </div>
                <div
                  class="absolute bottom-[55.91%] left-1/4 right-[74.82%] top-[43.75%]"
                  data-id="571"
                  data-name="basicNode"
                >
                  <div class="absolute left-[-8px] size-[16px] top-[-8px]" data-id="572" data-name="ripple">
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgRipple1.svg"
                    />
                  </div>
                  <div
                    class="absolute left-[-4px] size-[8px] top-[-4px]"
                    data-id="573"
                    data-name="EllipseFill"
                  >
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgEllipseFill1.svg"
                    />
                  </div>
                </div>
                <div
                  class="absolute bottom-[49.66%] left-[35%] right-[64.82%] top-1/2"
                  data-id="574"
                  data-name="basicNode"
                >
                  <div class="absolute left-[-8px] size-[16px] top-[-8px]" data-id="575" data-name="ripple">
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgRipple1.svg"
                    />
                  </div>
                  <div
                    class="absolute left-[-4px] size-[8px] top-[-4px]"
                    data-id="576"
                    data-name="EllipseFill"
                  >
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgEllipseFill1.svg"
                    />
                  </div>
                </div>
                <div class="absolute inset-[31.25%_54.82%_68.41%_45%]" data-id="577" data-name="basicNode">
                  <div class="absolute left-[-8px] size-[16px] top-[-8px]" data-id="578" data-name="ripple">
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgRipple1.svg"
                    />
                  </div>
                  <div
                    class="absolute left-[-4px] size-[8px] top-[-4px]"
                    data-id="579"
                    data-name="EllipseFill"
                  >
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgEllipseFill1.svg"
                    />
                  </div>
                </div>
                <div class="absolute inset-[56.25%_44.82%_43.41%_55%]" data-id="580" data-name="basicNode">
                  <div class="absolute left-[-8px] size-[16px] top-[-8px]" data-id="581" data-name="ripple">
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgRipple1.svg"
                    />
                  </div>
                  <div
                    class="absolute left-[-4px] size-[8px] top-[-4px]"
                    data-id="582"
                    data-name="EllipseFill"
                  >
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgEllipseFill1.svg"
                    />
                  </div>
                </div>
                <div class="absolute inset-[68.75%_34.82%_30.91%_65%]" data-id="583" data-name="basicNode">
                  <div class="absolute left-[-8px] size-[16px] top-[-8px]" data-id="584" data-name="ripple">
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgRipple1.svg"
                    />
                  </div>
                  <div
                    class="absolute left-[-4px] size-[8px] top-[-4px]"
                    data-id="585"
                    data-name="EllipseFill"
                  >
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgEllipseFill1.svg"
                    />
                  </div>
                </div>
                <div
                  class="absolute bottom-[68.41%] left-3/4 right-[24.82%] top-[31.25%]"
                  data-id="586"
                  data-name="basicNode"
                >
                  <div class="absolute left-[-8px] size-[16px] top-[-8px]" data-id="587" data-name="ripple">
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgRipple1.svg"
                    />
                  </div>
                  <div
                    class="absolute left-[-4px] size-[8px] top-[-4px]"
                    data-id="588"
                    data-name="EllipseFill"
                  >
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgEllipseFill1.svg"
                    />
                  </div>
                </div>
                <div class="absolute inset-[56.25%_14.82%_43.41%_85%]" data-id="589" data-name="basicNode">
                  <div class="absolute left-[-8px] size-[16px] top-[-8px]" data-id="590" data-name="ripple">
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgRipple1.svg"
                    />
                  </div>
                  <div
                    class="absolute left-[-4px] size-[8px] top-[-4px]"
                    data-id="591"
                    data-name="EllipseFill"
                  >
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgEllipseFill1.svg"
                    />
                  </div>
                </div>
                <div class="absolute inset-[37.5%_4.82%_62.16%_95%]" data-id="592" data-name="basicNode">
                  <div class="absolute left-[-8px] size-[16px] top-[-8px]" data-id="593" data-name="ripple">
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgRipple1.svg"
                    />
                  </div>
                  <div
                    class="absolute left-[-4px] size-[8px] top-[-4px]"
                    data-id="594"
                    data-name="EllipseFill"
                  >
                    <img
                      alt=""
                      class="absolute block inset-0 max-w-none size-full"
                      src="./art/imgEllipseFill1.svg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        class="content-stretch flex items-start pb-[8px] pl-[23px] relative shrink-0 w-full"
        data-id="596"
        data-name="横坐标轴"
      >
        <div
          class="content-stretch flex flex-[1_0_0] flex-col items-end min-w-px relative"
          data-id="597"
          data-name="xLabelBox"
        >
          <p
            class="[word-break:break-word] font-normal leading-[normal] not-italic relative shrink-0 text-[#000000b3] text-[12px] text-center w-full"
            data-id="598"
          >
            第1周
          </p>
        </div>
        <div
          class="content-stretch flex flex-[1_0_0] flex-col items-end min-w-px relative"
          data-id="599"
          data-name="xLabelBox"
        >
          <p
            class="[word-break:break-word] font-normal leading-[normal] not-italic relative shrink-0 text-[#000000b3] text-[12px] text-center w-full"
            data-id="600"
          >
            第2周
          </p>
        </div>
        <div
          class="content-stretch flex flex-[1_0_0] flex-col items-end min-w-px relative"
          data-id="601"
          data-name="xLabelBox"
        >
          <p
            class="[word-break:break-word] font-normal leading-[normal] not-italic relative shrink-0 text-[#000000b3] text-[12px] text-center w-full"
            data-id="602"
          >
            第3周
          </p>
        </div>
        <div
          class="content-stretch flex flex-[1_0_0] flex-col items-end min-w-px relative"
          data-id="603"
          data-name="xLabelBox"
        >
          <p
            class="[word-break:break-word] font-normal leading-[normal] not-italic relative shrink-0 text-[#000000b3] text-[12px] text-center w-full"
            data-id="604"
          >
            第4周
          </p>
        </div>
        <div
          class="content-stretch flex flex-[1_0_0] flex-col items-end min-w-px relative"
          data-id="605"
          data-name="xLabelBox"
        >
          <p
            class="[word-break:break-word] font-normal leading-[normal] not-italic relative shrink-0 text-[#000000b3] text-[12px] text-center w-full"
            data-id="606"
          >
            第5周
          </p>
        </div>
        <div
          class="content-stretch flex flex-[1_0_0] flex-col items-end min-w-px relative"
          data-id="607"
          data-name="xLabelBox"
        >
          <p
            class="[word-break:break-word] font-normal leading-[normal] not-italic relative shrink-0 text-[#000000b3] text-[12px] text-center w-full"
            data-id="608"
          >
            第6周
          </p>
        </div>
        <div
          class="content-stretch flex flex-[1_0_0] flex-col items-end min-w-px relative"
          data-id="609"
          data-name="xLabelBox"
        >
          <p
            class="[word-break:break-word] font-normal leading-[normal] not-italic relative shrink-0 text-[#000000b3] text-[12px] text-center w-full"
            data-id="610"
          >
            第7周
          </p>
        </div>
        <div
          class="content-stretch flex flex-[1_0_0] flex-col items-end min-w-px relative"
          data-id="611"
          data-name="xLabelBox"
        >
          <p
            class="[word-break:break-word] font-normal leading-[normal] not-italic relative shrink-0 text-[#000000b3] text-[12px] text-center w-full"
            data-id="612"
          >
            第8周
          </p>
        </div>
        <div
          class="content-stretch flex flex-[1_0_0] flex-col items-end min-w-px relative"
          data-id="613"
          data-name="xLabelBox"
        >
          <p
            class="[word-break:break-word] font-normal leading-[normal] not-italic relative shrink-0 text-[#000000b3] text-[12px] text-center w-full"
            data-id="614"
          >
            第9周
          </p>
        </div>
        <div
          class="content-stretch flex flex-[1_0_0] flex-col items-end min-w-px relative"
          data-id="615"
          data-name="xLabelBox"
        >
          <p
            class="[word-break:break-word] font-normal leading-[normal] not-italic relative shrink-0 text-[#000000b3] text-[12px] text-center w-full"
            data-id="616"
          >
            第10周
          </p>
        </div>
      </div>
    </div>
    <div class="absolute contents left-[471px] top-[28px]" data-id="617" data-name="时间选择">
      <div
        class="absolute h-[24px] left-[471px] rounded-[8px] top-[28px] w-[163px]"
        data-id="618"
        style="
          background-image: url('data:image/svg+xml;utf8,&lt;svg viewBox=%270 0 163 24%27 xmlns=%27http://www.w3.org/2000/svg%27 preserveAspectRatio=%27none%27&gt;&lt;rect x=%270%27 y=%270%27 height=%27100%%27 width=%27100%%27 fill=%27url(%23grad)%27 opacity=%270.5%27/&gt;&lt;defs&gt;&lt;radialGradient id=%27grad%27 gradientUnits=%27userSpaceOnUse%27 cx=%270%27 cy=%270%27 r=%2710%27 gradientTransform=%27matrix(-4.1676 2.7089e-12 -4.7767e-13 -27 163 12)%27&gt;&lt;stop stop-color=%27rgba(15,239,254,1)%27 offset=%270%27/&gt;&lt;stop stop-color=%27rgba(8,192,252,1)%27 offset=%270.5%27/&gt;&lt;stop stop-color=%27rgba(0,145,250,1)%27 offset=%271%27/&gt;&lt;/radialGradient&gt;&lt;/defs&gt;&lt;/svg&gt;');
        "
      />
      <div class="absolute inset-[14.39%_6.51%_83.6%_92.07%]" data-id="619" data-name="Vector">
        <img alt="" class="absolute block inset-0 max-w-none size-full" src="./art/imgVector.svg" />
      </div>
      <div
        class="absolute flex h-[12px] items-center justify-center left-[604.5px] top-[34px] w-0"
        data-id="620"
      >
        <div class="flex-none rotate-90">
          <div class="h-0 relative w-[12px]">
            <div class="absolute inset-[-0.5px_0]">
              <img alt="" class="block max-w-none size-full" src="./art/imgLine2.svg" />
            </div>
          </div>
        </div>
      </div>
      <p
        class="[word-break:break-word] absolute leading-[normal] left-[483px] not-italic text-[#fff7f7] text-[12px] top-[calc(50%-100px)] whitespace-nowrap"
        data-id="621"
      >
        {{ terms[term] }}
      </p>
    </div>
    <div
      class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col heavy justify-center leading-[0] left-[28px] not-italic text-[#313131] text-[16px] top-[37.5px] tracking-[.05em] whitespace-nowrap"
      data-id="622"
    >
      <p class="leading-[35px]">数据趋势</p>
    </div>
    <div
      class="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_3px_3px_0.5px_-3.5px_#ffffff80,inset_2px_2px_1px_-2px_#b3b3b3,inset_-2px_-2px_1px_-2px_#b3b3b3,inset_0px_0px_0px_1px_#999,inset_0px_0px_22px_0px_#f2f2f280]"
    />

    <svg v-if="term" viewBox="0 0 600 160" class="semester">
      <g v-for="i in 5" :key="i">
        <text y="12" :transform="'translate(0 ' + (i - 1) * 32 + ')'">{{ 24 - 4 * i }}</text>
        <path :d="'M24 ' + (6 + (i - 1) * 32) + 'h574'" stroke="#ccc" stroke-dasharray="2 3" />
      </g>
      <g v-for="(set, j) in weeks" :key="j">
        <polyline
          :points="set.map((v, i) => [52 + i * 57.6, 166 - 8 * v].join(',')).join(' ')"
          fill="none"
          :stroke="j ? '#ff9083' : '#8977ff'"
          stroke-width="2"
        />
        <circle
          v-for="(v, i) in set"
          :key="i"
          :cx="52 + i * 57.6"
          :cy="166 - 8 * v"
          r="4"
          :fill="j ? '#ff9083' : '#8977ff'"
        />
      </g>
      <text v-for="i in 10" :key="i" :x="52 + (i - 1) * 57.6" y="152" text-anchor="middle">第{{ i }}周</text>
    </svg>
    <select class="termPick" aria-label="选择学期" v-model="term">
      <option v-for="(v, i) in terms" :key="i" :value="i">{{ v }}</option>
    </select>
    <button
      class="week"
      v-for="(v, i) in weeks[0]"
      :key="i"
      :style="{ left: 53 + i * 57.6 + 'px' }"
      @click="focus = i"
      @focus="focus = i"
      @blur="focus = -1"
      @mouseenter="focus = i"
      @mouseleave="focus = -1"
      :aria-label="'第' + (i + 1) + '周 新增' + v + ' 认领' + weeks[1][i]"
    ></button>
    <output v-if="focus >= 0" class="hoverTip" :style="{ left: Math.min(452, focus * 57 + 20) + 'px' }"
      >第{{ focus + 1 }}周 · 新增 {{ weeks[0][focus] }} / 认领 {{ weeks[1][focus] }}</output
    >
  </div>
</template>
