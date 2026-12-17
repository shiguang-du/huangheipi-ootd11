import { asset } from '../utils'

// 好物卡片顶部的实拍图背景：按品类/色系映射项目内已有的实物照片。
// 卡片会以低透明度铺底（见 ItemCard.vue），营造真实物品氛围而不干扰文字。
const PHOTO_BY_ID = {
  1: '1.jpg',    // 燕麦色针织衫
  2: '15.jpg',   // 深蓝裤装
  3: '9.jpg',    // 连帽卫衣
  4: '7.jpg',    // 基础 T 恤
  5: '13.jpg',   // 白衬衫
  6: '8.jpg',    // 砖红衬衫
  7: '3.jpg',    // 暖棕米调
  8: '6.jpg',    // 米色编织
  9: '16.jpg',   // 暖棕
  10: '19.jpg',  // 红调
  11: '22.jpg',  // 红调
  12: '5.jpg',   // 棕红
  13: '3.jpg',   // 枫叶棕
  14: '19.jpg',  // 烂番茄红
  15: '28.jpg',  // 豆沙粉
  16: '23.jpg',  // 耳饰
  17: '25.jpg',  // 项链
  18: '29.jpg',  // 托特包
  19: '28.jpg',  // 发饰
  20: '32.jpg',  // 有线耳机
  21: '33.jpg'   // 头戴耳机
}

export function itemPhoto(item) {
  const file = PHOTO_BY_ID[item?.id]
  return file ? asset('images/wardrobe/' + file) : ''
}
