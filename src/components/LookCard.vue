<template>
  <RouterLink class="card look-card" :to="`/look/${look.id}`">
    <div class="cover" :class="look.cover || 'gradient-1'">
      <span class="cover-tag">{{ look.scene }} · {{ look.season }}</span>
      <span class="cover-title">{{ look.colors }}</span>
    </div>
    <div class="card-body">
      <h3>{{ look.title }}</h3>
      <div class="chips">
        <span class="chip accent">预算 ¥{{ look.budget }} 内</span>
        <span class="chip">{{ look.fav_count || 0 }} 人收藏</span>
      </div>
      <div class="card-foot">
        <span>@{{ look.author_name }}</span>
        <span>看详情 →</span>
      </div>
    </div>
  </RouterLink>
</template>

<script setup>
defineProps({ look: { type: Object, required: true } })
</script>
