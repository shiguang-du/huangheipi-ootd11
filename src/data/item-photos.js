// 好物卡片 / 衣橱的「干净单品图」类型映射。
// 旧版本把好物 id 映射到一堆杂乱实拍照片（口红甚至映射到鞋子 19.jpg），
// 造成背景错乱。现在统一用矢量单品图：每个单品画自己，背景干净、颜色准确。

// 平价好物（items 表）id -> art 类型
const ART_BY_ITEM_ID = {
  1: 'top-knit',      // 燕麦色圆领针织衫
  2: 'bottom-pants',  // 深蓝高腰直筒裤
  3: 'top-hoodie',    // 墨绿连帽卫衣
  4: 'top-tee',       // 焦糖棕基础 T 恤
  5: 'top-shirt',     // 米白宽松衬衫
  6: 'top-shirt',     // 砖红宽松衬衫
  7: 'foundation',    // 黄调粉底液
  8: 'primer',        // 润色隔离乳
  9: 'brow',          // 暖棕眉笔
  10: 'lipstick',     // 豆沙红棕唇泥
  11: 'lipstick',     // 砖红哑光唇釉
  12: 'lipstick',     // 奶茶棕润唇膏
  13: 'lipstick',     // 枫叶红棕唇釉
  14: 'lipstick',     // 烂番茄色口红
  15: 'lipstick',     // 玫瑰豆沙唇膏
  16: 'acc-earrings', // 银色小圆耳钉
  17: 'acc-necklace', // 细金属项链
  18: 'bag-tote',     // 黑色帆布托特包
  19: 'acc-hairclip', // 深色发圈/发夹
  20: 'audio-earbuds',// 半入耳式有线耳机
  21: 'audio-headphones' // 平价头戴式耳机
}

// 按分类 / 名称推断（用于用户新投稿、没有固定 id 的好物）
function artByCategory(item) {
  const cat = String(item?.category || '')
  const name = String(item?.name || '')
  if (cat === '口红') return 'lipstick'
  if (cat === '底妆') {
    if (/眉/.test(name)) return 'brow'
    if (/隔离|妆前|乳/.test(name)) return 'primer'
    return 'foundation'
  }
  if (cat === '耳机') return /头戴|包耳/.test(name) ? 'audio-headphones' : 'audio-earbuds'
  if (cat === '配饰') {
    if (/耳/.test(name)) return 'acc-earrings'
    if (/项链/.test(name)) return 'acc-necklace'
    if (/包/.test(name)) return 'bag-tote'
    if (/发|夹/.test(name)) return 'acc-hairclip'
    if (/帽/.test(name)) return 'acc-cap'
    return 'acc-necklace'
  }
  if (cat === '穿搭') {
    if (/裤/.test(name)) return /牛仔/.test(name) ? 'bottom-jeans' : 'bottom-pants'
    if (/裙/.test(name)) return 'bottom-skirt'
    if (/卫衣/.test(name)) return 'top-hoodie'
    if (/T\s?恤/.test(name)) return 'top-tee'
    if (/衬衫/.test(name)) return 'top-shirt'
    if (/针织|开衫/.test(name)) return 'top-knit'
    if (/背心/.test(name)) return 'top-tank'
    return 'top-knit'
  }
  return 'lipstick'
}

export function itemArt(item) {
  const id = Number(item?.id)
  return ART_BY_ITEM_ID[id] || artByCategory(item)
}
