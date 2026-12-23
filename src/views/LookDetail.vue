<template>
  <div class="container">
    <div v-if="loading" class="loading">正在展开搭配…</div>
    <div v-else-if="look" class="detail-layout">
      <div>
        <div class="detail-cover" :class="look.cover || 'gradient-1'">
          <span class="chip">{{ look.scene }} · {{ look.season }} · ¥{{ look.budget }} 内</span>
          <h1>{{ look.title }}</h1>
        </div>

        <div class="card panel" style="margin-top: 16px;">
          <h2>这套怎么搭</h2>
          <div class="detail-row"><strong>配色</strong>{{ look.colors }}</div>
          <div class="detail-row"><strong>穿搭</strong>{{ look.outfit }}</div>
          <div class="detail-row"><strong>底妆</strong>{{ look.makeup || '按当天状态简化，舒服最重要。' }}</div>
          <div class="detail-row"><strong>口红</strong>{{ look.lip || '豆沙红棕类，日常不抢戏。' }}</div>
          <div class="detail-row"><strong>配饰 / 耳机</strong>{{ look.accessories }}</div>
          <p class="note">
            每个人肤质不同，底妆和口红上脸效果会有差异。建议先试小样或做局部测试，别硬跟风。
          </p>
        </div>

        <!-- 作者 / 管理员可见的审核状态提示（pending 未公开、rejected 已驳回） -->
        <div v-if="canEdit && look.status === 'pending'" class="card panel review-hint pending">
          <strong>⏳ 审核中</strong>
          <p>这套方案正在等待管理员审核，通过后才会出现在「搭配方案」里供所有人查看。</p>
        </div>
        <div v-else-if="canEdit && look.status === 'rejected'" class="card panel review-hint rejected">
          <strong>✕ 未通过</strong>
          <p>这套方案未通过审核，目前仅自己可见；可编辑后重新等待审核，或联系管理员。</p>
        </div>

        <div v-if="canEdit" class="card panel">
          <h2>编辑这套方案</h2>
          <div class="field"><label>标题</label><input v-model="editForm.title" class="input" /></div>
          <div class="field"><label>配色</label><input v-model="editForm.colors" class="input" /></div>
          <div class="field"><label>穿搭</label><textarea v-model="editForm.outfit" class="textarea" /></div>
          <div class="field"><label>预算（元）</label><input v-model.number="editForm.budget" type="number" class="input" /></div>
          <div class="form-actions">
            <button class="btn btn-primary btn-sm" @click="saveEdit">保存修改</button>
            <button class="btn btn-danger btn-sm" @click="removeLook">删除方案</button>
          </div>
        </div>
      </div>

      <div>
        <div class="card panel">
          <h2>为什么适合黄黑皮</h2>
          <p>{{ look.reason }}</p>
          <h2 style="margin-top: 18px;">避雷点</h2>
          <p class="avoid">{{ look.avoid }}</p>
          <div class="card-foot" style="margin-top: 14px;">
            <span>@{{ look.author_name }} 分享</span>
            <span>{{ look.fav_count || 0 }} 人收藏</span>
          </div>
        </div>

        <div class="card panel">
          <button class="btn btn-primary" style="width: 100%;" @click="toggleFavorite">
            {{ favorited ? '已收藏，点一下取消' : '收藏这套' }}
          </button>
        </div>

        <div class="card panel">
          <h2>同学留言</h2>
          <div v-if="look.comments?.length" class="comment-list">
            <div v-for="comment in look.comments" :key="comment.id" class="comment-row">
              <Avatar :user="{ username: comment.username, avatar: comment.avatar, role: comment.role }" :size="32" />
              <div class="comment-main">
                <div class="comment-meta">
                  <strong>{{ comment.username }}</strong>
                  <small>{{ comment.created_at }}</small>
                  <button v-if="canDeleteComment(comment)" class="comment-del" type="button" @click="deleteComment(comment)">删除</button>
                </div>
                <p>{{ comment.content }}</p>
              </div>
            </div>
          </div>
          <p v-else class="empty" style="padding: 18px;">还没有留言，来说第一句～</p>

          <div v-if="userStore.isLogin" style="margin-top: 14px;">
            <textarea v-model="commentText" class="textarea" placeholder="说说你的肤色/预算/穿着体验，友好交流～"></textarea>
            <button class="btn btn-primary btn-sm" style="margin-top: 8px;" @click="postComment">发表留言</button>
          </div>
          <RouterLink v-else class="btn btn-ghost btn-sm" to="/login">登录后留言</RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../api'
import { useUserStore } from '../stores/user'
import Avatar from '../components/Avatar.vue'
import { showToast, errMessage } from '../utils'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const look = ref(null)
const loading = ref(true)
const favorited = ref(false)
const commentText = ref('')
const editForm = reactive({})

const canEdit = computed(() => {
  if (!userStore.isLogin || !look.value) return false
  return userStore.isAdmin || userStore.user?.id === look.value.author_id
})

async function load() {
  loading.value = true
  try {
    look.value = await api.get(`/looks/${route.params.id}`)
    Object.assign(editForm, {
      title: look.value.title,
      colors: look.value.colors,
      outfit: look.value.outfit,
      budget: look.value.budget
    })
  } catch (error) {
    showToast(errMessage(error))
  } finally {
    loading.value = false
  }
}

async function toggleFavorite() {
  if (!userStore.isLogin) {
    showToast('先登录才能收藏哦')
    return router.push({ name: 'login', query: { redirect: route.fullPath } })
  }
  try {
    const data = await api.post(`/looks/${look.value.id}/favorite`)
    favorited.value = data.favorited
    look.value.fav_count = Math.max(0, (look.value.fav_count || 0) + (data.favorited ? 1 : -1))
    showToast(data.favorited ? '收藏成功' : '已取消收藏')
  } catch (error) {
    showToast(errMessage(error))
  }
}

async function postComment() {
  if (commentText.value.trim().length < 2) return showToast('至少写 2 个字再发送')
  try {
    await api.post(`/looks/${look.value.id}/comments`, { content: commentText.value })
    commentText.value = ''
    showToast('留言成功')
    await load()
  } catch (error) {
    showToast(errMessage(error))
  }
}

// 本人可删自己的留言，管理员可删任意留言
const canDeleteComment = (c) => userStore.isAdmin || (!!c.user_id && c.user_id === userStore.user?.id)

async function deleteComment(comment) {
  if (!canDeleteComment(comment)) return
  if (!window.confirm('确定删除这条留言吗？删除后不能恢复。')) return
  try {
    await api.delete(`/comments/${comment.id}`)
    showToast('已删除')
    await load()
  } catch (error) {
    showToast(errMessage(error))
  }
}

async function saveEdit() {
  try {
    await api.put(`/looks/${look.value.id}`, editForm)
    showToast('修改已保存')
    await load()
  } catch (error) {
    showToast(errMessage(error))
  }
}

async function removeLook() {
  if (!window.confirm('确定删除这套方案吗？删除后不能恢复。')) return
  try {
    await api.delete(`/looks/${look.value.id}`)
    showToast('已删除')
    router.push('/looks')
  } catch (error) {
    showToast(errMessage(error))
  }
}

onMounted(load)
</script>

<style scoped>
.avoid { color: var(--muted); }
.review-hint { margin-top: 16px; padding: 14px 16px; border-radius: 12px; font-size: 13.5px; line-height: 1.55; }
.review-hint p { margin: 6px 0 0; color: var(--muted); }
.review-hint.pending { background: #fff6e6; border: 1px solid #f3d38b; }
.review-hint.pending strong { color: #8a5a00; }
.review-hint.rejected { background: #fdecec; border: 1px solid #f3b0ad; }
.review-hint.rejected strong { color: #b3261e; }
/* 头像+昵称式评论列表 */
.comment-list { display: flex; flex-direction: column; gap: 12px; }
.comment-row { display: flex; align-items: flex-start; gap: 9px; padding-bottom: 12px; border-bottom: 1px dashed var(--line); }
.comment-row:last-child { border-bottom: none; padding-bottom: 0; }
.comment-main { flex: 1; min-width: 0; }
.comment-meta { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; }
.comment-meta strong { font-size: 12.5px; font-weight: 700; color: var(--ink-soft); }
.comment-meta small { font-size: 11px; color: var(--muted); margin-left: 0; }
.comment-del { margin-left: auto; background: none; border: 1px solid var(--line-strong); color: var(--red); font-size: 11px; padding: 1px 8px; border-radius: 999px; cursor: pointer; }
.comment-del:hover { background: #fde7e5; }
.comment-main p { margin: 3px 0 0; font-size: 13px; line-height: 1.55; color: var(--ink); }
</style>
