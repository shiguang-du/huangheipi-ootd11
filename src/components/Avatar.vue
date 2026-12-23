<template>
  <div class="avatar" :class="{ admin: isAdmin }" :style="boxStyle">
    <!-- 管理员：只显示管理员 logo（盾徽），不显示照片或首字母 -->
    <svg v-if="isAdmin" class="avatar-logo" viewBox="0 0 24 24" fill="none" role="img" aria-label="管理员">
      <path d="M12 2 4 5v6c0 5 3.4 8.6 8 11 4.6-2.4 8-6 8-11V5l-8-3Z" fill="currentColor" opacity="0.18" />
      <path d="M12 2 4 5v6c0 5 3.4 8.6 8 11 4.6-2.4 8-6 8-11V5l-8-3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
      <path d="m8.6 12 2.3 2.3 4.5-4.6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <!-- 普通用户：上传过照片则显示照片，否则显示用户名首字母 -->
    <img v-else-if="user?.avatar" :src="user.avatar" :alt="user.username || '头像'" />
    <template v-else>{{ (user?.username || '我').slice(0, 1).toUpperCase() }}</template>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  user: { type: Object, default: null },
  size: { type: Number, default: 40 }
})

const isAdmin = computed(() => props.user?.role === 'admin')
const boxStyle = computed(() => ({ width: props.size + 'px', height: props.size + 'px', fontSize: Math.round(props.size * 0.46) + 'px' }))
</script>

<style scoped>
.avatar {
  border-radius: 50%; flex: none; display: grid; place-items: center; overflow: hidden;
  background: linear-gradient(145deg, #e8c491, #b3774b); color: #fffaf2;
  font-family: var(--serif); font-weight: 700; box-shadow: 0 4px 10px -6px rgba(122, 70, 44, 0.5);
}
.avatar.admin { background: linear-gradient(145deg, #464d61, #22262f); color: #ffd479; }
.avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }
.avatar-logo { width: 56%; height: 56%; }
</style>
