// 衣橱单品「按实物图核定」的统一数据：名称 / 颜色名 / 色值三处共用一套。
// 目的：卡片的名称颜色词、颜色标签、色块，以及人物上身颜色，全部与照片实物一致。
// 例如 id 2 照片是宝蓝色连帽卫衣，旧数据叫“墨绿连帽卫衣 #3f5b45”，这里统一改为宝蓝。
export const wardrobeFix = {
  1:  { name: '燕麦针织开衫',     color_name: '燕麦色', color_hex: '#b9a68c' },
  2:  { name: '宝蓝色连帽卫衣',   color_name: '宝蓝色', color_hex: '#2743c8' },
  3:  { name: '焦糖棕针织衫',     color_name: '焦糖棕', color_hex: '#8a6b4a' },
  4:  { name: '白色宽松衬衫',     color_name: '白色',   color_hex: '#e6ddcc' },
  5:  { name: '酒红条纹针织衫',   color_name: '酒红色', color_hex: '#9c3b42' },
  6:  { name: '姜黄针织背心',     color_name: '姜黄色', color_hex: '#c49a2c' },
  7:  { name: '灰色短袖T恤',      color_name: '灰色',   color_hex: '#6f6a62' },
  8:  { name: '卡其条纹衬衫',     color_name: '卡其色', color_hex: '#8a6242' },
  9:  { name: '深蓝直筒长裤',     color_name: '深蓝色', color_hex: '#2b3a6b' },
  10: { name: '卡其工装长裤',     color_name: '卡其色', color_hex: '#8a7d63' },
  11: { name: '灰色百褶半裙',     color_name: '灰色',   color_hex: '#8a8a8a' },
  12: { name: '浅蓝直筒牛仔',     color_name: '浅蓝色', color_hex: '#9ab4c8' },
  13: { name: '米白休闲短裤',     color_name: '米白色', color_hex: '#cfc5b5' },
  14: { name: '卡其休闲长裤',     color_name: '卡其色', color_hex: '#8a7d63' },
  15: { name: '浅蓝牛仔外套',     color_name: '浅蓝色', color_hex: '#7d9db8' },
  16: { name: '驼色呢子大衣',     color_name: '驼色',   color_hex: '#a8875e' },
  17: { name: '深蓝印花衬衫',     color_name: '深蓝色', color_hex: '#2f3d7a' },
  18: { name: '米白防晒衬衫',     color_name: '米白色', color_hex: '#eae0ce' },
  19: { name: '薄荷绿帆布鞋',     color_name: '薄荷绿', color_hex: '#a8c8bd' },
  20: { name: '黑色帆布板鞋',     color_name: '黑色',   color_hex: '#2e2e2e' },
  21: { name: '棕色短靴',         color_name: '棕色',   color_hex: '#8a6242' },
  22: { name: '浅绿系带帆布鞋',   color_name: '薄荷绿', color_hex: '#a8c8bd' },
  23: { name: '银色水钻耳钉',     color_name: '银色',   color_hex: '#d8d8dc' },
  24: { name: '金色细项链',       color_name: '金色',   color_hex: '#c9a24a' },
  25: { name: '银色细项链',       color_name: '银色',   color_hex: '#d0d0d0' },
  26: { name: '深绿棒球帽',       color_name: '深绿色', color_hex: '#2f4a35' },
  27: { name: '编织草帽',         color_name: '浅棕色', color_hex: '#b5895a' },
  28: { name: '彩色发夹套装',     color_name: '彩色',   color_hex: '#e0a0b0' },
  29: { name: '黑色帆布托特包',   color_name: '黑色',   color_hex: '#242424' },
  30: { name: '牛皮纸托特包',     color_name: '浅棕色', color_hex: '#b09068' },
  31: { name: '黑色双肩包',       color_name: '黑色',   color_hex: '#2b2b2b' },
  32: { name: '白色半入耳耳机',   color_name: '白色',   color_hex: '#e5e5e5' },
  33: { name: '黑色头戴耳机',     color_name: '黑色',   color_hex: '#2b2b2b' },
  34: { name: '金色层叠项链',     color_name: '金色',   color_hex: '#cbb27a' }
}

// 数据层统一套用：让衣橱列表里的名称、颜色名、色值都按实物图走
export function applyWardrobeFix(item) {
  const fix = wardrobeFix[Number(item?.id)]
  if (!fix) return item
  return { ...item, ...fix }
}

// 人物上身取色：优先用统一色表，保证人物颜色 = 卡片色块 = 实物图色
export function figureColor(item, fallback) {
  if (!item) return fallback
  return wardrobeFix[Number(item.id)]?.color_hex || item.color_hex || fallback
}
