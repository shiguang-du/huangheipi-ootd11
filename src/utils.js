export function showToast(message) {
  window.dispatchEvent(new CustomEvent('app-toast', { detail: message }))
}

export const scenes = ['上课', '日常', '出游', '约会']
export const seasons = ['春秋', '春', '夏', '秋冬', '冬', '四季']
export const categories = ['穿搭', '底妆', '口红', '配饰', '耳机']

export function priceLabel(min, max) {
  if (min === max) return `¥${min}`
  return `¥${min}-${max}`
}

export function errMessage(error) {
  return error?.message || error?.response?.data?.message || '操作失败，请稍后再试'
}

// public/ 下静态资源的 base 感知路径：本地开发（/）与 GitHub Pages 子路径（/huangheipi-ootd11/）都能正确解析
export const asset = (p) => import.meta.env.BASE_URL + String(p || '').replace(/^\/+/, '')
