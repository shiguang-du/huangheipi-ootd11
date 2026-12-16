<template>
  <div class="card item-card">
    <div class="card-body">
      <div class="chips">
        <span class="chip accent">{{ item.category }}</span>
        <span class="chip">{{ item.scene }}</span>
        <span class="chip">{{ item.season }}</span>
      </div>
      <h3>{{ item.name }}</h3>
      <p class="reason">{{ item.reason }}</p>
      <p class="avoid">避雷：{{ item.avoid }}</p>
      <div class="card-foot">
        <strong class="price">{{ priceLabel(item.price_min, item.price_max) }}</strong>
        <span>@{{ item.author_name }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { priceLabel } from '../utils'
defineProps({ item: { type: Object, required: true } })
</script>

<style scoped>
.reason { color: var(--ink); font-size: 14px; margin: 0 0 8px; }
.avoid { color: var(--muted); font-size: 12px; margin: 0 0 14px; }
.price { color: var(--accent-dark); font-size: 16px; }
</style>
