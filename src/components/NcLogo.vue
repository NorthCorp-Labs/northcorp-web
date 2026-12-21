<script setup lang="ts">
import { company } from '../content/site'

withDefaults(defineProps<{ size?: number; wordmark?: boolean }>(), { size: 18, wordmark: true })
// Last word of the name is shown muted, e.g. "NorthCorp Labs".
const words = company.name.split(' ')
const lead = words.slice(0, -1).join(' ')
const tail = words[words.length - 1]
</script>

<template>
  <span class="nc-logo">
    <svg :height="size" :width="size * 632 / 412" viewBox="196 308 632 412" aria-hidden="true">
      <g fill="var(--accent)"><g transform="translate(0,1024) scale(0.1,-0.1)"><path d="M6170 7077 c-36 -12 -132 -61 -215 -109 -314 -181 -836 -482 -1215 -702 -129 -75 -236 -140 -237 -144 -1 -4 51 -50 115 -102 149 -120 395 -323 626 -515 218 -180 390 -322 462 -381 l53 -44 3 383 c3 375 3 383 26 433 13 28 40 67 60 87 45 43 412 254 457 263 39 7 107 -10 160 -41 22 -12 162 -89 310 -170 149 -81 484 -266 745 -410 597 -330 662 -365 666 -365 2 0 3 196 2 436 l-3 437 -170 96 c-93 54 -264 151 -380 216 -255 144 -556 315 -850 484 -121 69 -249 136 -285 148 -91 32 -239 32 -330 0z M2505 6844 c-181 -112 -358 -221 -392 -241 l-63 -37 0 -1509 0 -1509 33 20 c17 11 129 79 247 152 118 73 281 173 363 223 l147 90 0 999 c0 619 4 998 9 996 13 -4 1189 -934 2092 -1653 124 -99 419 -333 655 -520 236 -187 514 -408 619 -492 242 -194 281 -216 398 -221 54 -3 105 0 133 8 26 7 132 63 238 123 175 101 803 456 1089 616 l117 66 0 443 0 443 -87 -47 c-49 -26 -144 -77 -213 -114 -69 -37 -228 -122 -355 -190 -126 -67 -273 -146 -325 -175 -105 -58 -350 -190 -448 -242 -86 -45 -124 -44 -190 4 -28 21 -221 175 -429 343 -208 167 -661 531 -1008 808 -346 277 -673 538 -725 581 -305 247 -1130 905 -1350 1076 -63 49 -137 106 -164 127 -27 21 -51 38 -55 38 -3 -1 -154 -93 -336 -206z M3362 4679 l3 -502 250 -151 c381 -230 535 -324 840 -511 154 -94 360 -219 457 -278 l178 -107 260 151 c144 84 259 155 258 160 -2 4 -75 62 -163 130 -88 67 -210 161 -272 208 -109 84 -710 552 -868 675 -44 35 -138 108 -210 162 -71 55 -170 131 -220 170 -233 182 -491 381 -503 388 -10 6 -12 -93 -10 -495z"/></g></g>
    </svg>
    <span v-if="wordmark" class="word">{{ lead }}<span>{{ " " + tail }}</span></span>
  </span>
</template>

<style scoped>
.nc-logo { display: inline-flex; align-items: center; gap: 10px; color: var(--ink); }
svg { display: block; flex: none; }
.word { font-weight: 500; font-size: 15px; letter-spacing: -0.025em; white-space: nowrap; }
.word span { color: var(--ink-3); }
</style>
