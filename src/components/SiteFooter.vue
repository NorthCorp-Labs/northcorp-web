<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { company, regions } from '../content/site'
import { featuredProducts } from '../content/products'
</script>

<template>
  <footer class="site-footer">
    <div class="foot-grid">
      <div class="about">
        <h4>{{ company.name }}</h4>
        <p>
          {{ company.positioning }} Headquartered in Islamabad, delivering offshore to customers in
          {{ regions.slice(1).map((r) => r.name).join(', ') }}.
        </p>
      </div>
      <div>
        <h4>Products</h4>
        <ul>
          <li v-for="p in featuredProducts" :key="p.slug">
            <RouterLink :to="`/products/${p.slug}`">{{ p.name }}</RouterLink>
          </li>
          <li><RouterLink to="/products">All products & work</RouterLink></li>
        </ul>
      </div>
      <div>
        <h4>Company</h4>
        <ul>
          <li><RouterLink to="/company">About</RouterLink></li>
          <li><RouterLink to="/achievements">Achievements</RouterLink></li>
          <li><RouterLink to="/company#offshore">Offshore delivery</RouterLink></li>
          <li><RouterLink to="/contact">Contact</RouterLink></li>
        </ul>
      </div>
      <div>
        <h4>Contact</h4>
        <ul>
          <li><a :href="`mailto:${company.email}`">{{ company.email }}</a></li>
          <li><span>{{ company.hq }}</span></li>
          <li><span>{{ company.domain }}</span></li>
        </ul>
      </div>
    </div>

    <div class="foot-mark" aria-hidden="true">NORTHCORP</div>

    <div class="foot-base">
      <div>© {{ new Date().getFullYear() }} {{ company.legal }} · All rights reserved</div>
      <div>Islamabad · Offshore · Web</div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer { margin-top: 24px; padding: 48px 0 28px; border-top: 1px solid var(--line); }
.foot-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 48px; margin-bottom: 32px; }
h4 {
  font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.18em;
  text-transform: uppercase; color: var(--ink-3); margin: 0 0 20px; font-weight: 400;
}
ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
a, span { color: var(--ink-2); text-decoration: none; font-size: 14px; transition: color 0.2s; }
a:hover { color: var(--ink); }
.about p { color: var(--ink-2); font-size: 14px; line-height: 1.6; max-width: 40ch; margin: 0; }
.foot-mark {
  font-family: 'Geist', sans-serif; font-weight: 600; font-size: clamp(56px, 11vw, 150px);
  line-height: 0.85; letter-spacing: -0.06em; color: transparent;
  -webkit-text-stroke: 1px var(--line-2); margin: 8px 0 24px; text-align: center; user-select: none;
}
.foot-base {
  padding-top: 28px; border-top: 1px solid var(--line);
  display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap;
  font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--ink-3);
  letter-spacing: 0.12em; text-transform: uppercase;
}
@media (max-width: 900px) {
  .foot-grid { grid-template-columns: 1fr 1fr; gap: 32px; }
  .about { grid-column: 1 / -1; }
}
</style>
