/* 诺里 NOLI · 示例数据
 * 注意：以下所有餐厅、地址、价格、评价均为原型演示用的虚构示例，不是真实商户信息。
 * photo 对象 {e: emoji, a: 渐变色1, b: 渐变色2} 用于在没有真实图片时生成“占位美食图”。
 */
window.NOLI_DATA = {
  restaurants: [
    {
      id: 'weilai',
      name: '味来中餐',
      nameKo: '미래중식당',
      cuisine: '川菜',
      tags: ['川菜', '家常菜', '可堂食'],
      avgPrice: 13000,
      distance: 0.6,
      angle: -40,
      baseRating: 4.7,
      address: '경북 경주시 동대로 일대（示例地址）· 东国大学 WISE 校区正门步行约 8 分钟',
      hours: '11:00 – 21:30（周一休息）',
      intro: '老板是四川人，麻婆豆腐和辣子鸡是招牌，留学生聚餐首选。可以用中文点餐。',
      cover: { e: '🌶️', a: '#FF9DBF', b: '#FF6F91' },
      dishes: [
        { zh: '麻婆豆腐', ko: '마파두부', desc: '麻辣鲜香，配米饭一绝，辣度可选', price: 9000, photo: { e: '🍲', a: '#FFB199', b: '#FF6F91' } },
        { zh: '锅包肉', ko: '꿔바로우', desc: '外酥里嫩的酸甜炸猪肉，东北做法', price: 16000, photo: { e: '🍖', a: '#FFD29D', b: '#FF9A8B' } },
        { zh: '辣子鸡', ko: '라즈지', desc: '干辣椒爆炒鸡块，越吃越香', price: 18000, photo: { e: '🍗', a: '#FF9A9E', b: '#F6416C' } },
        { zh: '番茄炒蛋', ko: '토마토 달걀볶음', desc: '妈妈的味道，不吃辣的同学放心点', price: 8000, photo: { e: '🍅', a: '#FFE29F', b: '#FFA99F' } }
      ]
    },
    {
      id: 'lanzhou',
      name: '兰州拉面',
      nameKo: '란저우 라멘',
      cuisine: '面食',
      tags: ['面食', '西北菜', '一人食'],
      avgPrice: 9000,
      distance: 1.4,
      angle: 35,
      baseRating: 4.6,
      address: '경북 경주시 석장동 일대（示例地址）· 校区后门方向，公交 2 站',
      hours: '10:30 – 21:00（全年无休）',
      intro: '现场手工拉面，汤头清亮，一个人下课来吃一碗刚刚好。',
      cover: { e: '🍜', a: '#FFE1EC', b: '#FF8FB1' },
      dishes: [
        { zh: '牛肉拉面', ko: '우육면', desc: '一清二白三红四绿，面型可选二细/韭叶', price: 9000, photo: { e: '🍜', a: '#FFE6B3', b: '#FFA07A' } },
        { zh: '凉皮', ko: '량피', desc: '酸辣爽口，夏天必点', price: 7000, photo: { e: '🥗', a: '#D4FC79', b: '#96E6A1' } },
        { zh: '大盘鸡', ko: '다판지', desc: '分量很大，建议 3–4 人分享，最后加皮带面', price: 25000, photo: { e: '🍗', a: '#FDCB82', b: '#F78CA0' } },
        { zh: '羊肉串', ko: '양꼬치', desc: '孜然味足，10 串起点', price: 12000, photo: { e: '🍢', a: '#FFB88C', b: '#DE6262' } }
      ]
    },
    {
      id: 'songzi',
      name: '松子中餐',
      nameKo: '송자중식',
      cuisine: '韩式中餐',
      tags: ['韩式中餐', '东北菜', '可外卖'],
      avgPrice: 11000,
      distance: 2.3,
      angle: 150,
      baseRating: 4.4,
      address: '경북 경주시 용강동 일대（示例地址）· 校区打车约 6 分钟',
      hours: '11:00 – 22:00（周日 17:00 开始）',
      intro: '韩国本地风味的中华料理，想体验韩剧同款炸酱面就来这里。',
      cover: { e: '🥟', a: '#FFD6E8', b: '#C084FC' },
      dishes: [
        { zh: '韩式炸酱面', ko: '짜장면', desc: '甜口黑酱，和国内炸酱面不太一样', price: 7000, photo: { e: '🍝', a: '#C9A27E', b: '#6B4F3A' } },
        { zh: '韩式海鲜辣汤面', ko: '짬뽕', desc: '红汤海鲜，辣度中等偏上', price: 8500, photo: { e: '🦐', a: '#FF9A8B', b: '#E52D27' } },
        { zh: '韩式糖醋肉', ko: '탕수육', desc: '酱汁另装，可以“蘸”也可以“浇”', price: 18000, photo: { e: '🍤', a: '#FFE29F', b: '#FF719A' } },
        { zh: '煎饺', ko: '군만두', desc: '套餐常送，皮脆馅多', price: 6000, photo: { e: '🥟', a: '#FFF1C1', b: '#F9C58D' } }
      ]
    },
    {
      id: 'mala',
      name: '小辣椒麻辣烫',
      nameKo: '마라탕 샤오라자오',
      cuisine: '麻辣烫',
      tags: ['麻辣烫', '自选称重', '一人食'],
      avgPrice: 12000,
      distance: 3.6,
      angle: 230,
      baseRating: 4.5,
      address: '경북 경주시 황성동 일대（示例地址）· 校区打车约 10 分钟',
      hours: '11:30 – 23:00',
      intro: '自选食材按重量计价，辣度 0–4 级可选，还有麻辣香锅。',
      cover: { e: '🥘', a: '#FF9A9E', b: '#FAD0C4' },
      dishes: [
        { zh: '麻辣烫', ko: '마라탕', desc: '自选称重，约 ₩2,000 / 100g', price: 12000, photo: { e: '🥘', a: '#FF7E5F', b: '#FEB47B' } },
        { zh: '麻辣香锅', ko: '마라샹궈', desc: '干拌版，2 人份起', price: 24000, photo: { e: '🌶️', a: '#F857A6', b: '#FF5858' } },
        { zh: '锅包肉', ko: '꿔바로우', desc: '小份可点', price: 13000, photo: { e: '🍖', a: '#FFDEE9', b: '#F5A35C' } }
      ]
    },
    {
      id: 'laojie',
      name: '老街羊肉串',
      nameKo: '라오지에 양꼬치',
      cuisine: '烧烤',
      tags: ['烧烤', '聚餐', '有啤酒'],
      avgPrice: 22000,
      distance: 7.2,
      angle: 300,
      baseRating: 4.3,
      address: '경북 경주시 황오동 일대（示例地址）· 庆州市区，打车约 15 分钟',
      hours: '17:00 – 01:00',
      intro: '自动翻转烤串机，适合周末聚餐。',
      cover: { e: '🍢', a: '#FDC830', b: '#F37335' },
      dishes: [
        { zh: '羊肉串', ko: '양꼬치', desc: '10 串一份，配孜然辣椒面', price: 15000, photo: { e: '🍢', a: '#F7971E', b: '#FFD200' } },
        { zh: '烤馒头片', ko: '구운 만터우', desc: '刷炼乳，甜甜的', price: 5000, photo: { e: '🍞', a: '#FFF6B7', b: '#F6416C' } }
      ]
    }
  ],

  seedReviews: [
    { id: 's1', rid: 'weilai', user: '小鹿同学', rating: 5, dish: '麻婆豆腐', spicy: 2, portion: '适中', wait: '不用等', date: '2026-11-21', text: '麻是真的麻！比学校食堂好吃一百倍，米饭可以免费续。老板会说中文，点菜完全没压力。', photos: [{ e: '🍲', a: '#FFB199', b: '#FF6F91' }] },
    { id: 's2', rid: 'weilai', user: '庆州干饭人', rating: 4, dish: '锅包肉', spicy: 0, portion: '偏多', wait: '10–30 分钟', date: '2026-11-15', text: '锅包肉很正宗，两个人吃一份够了。周五晚上人多，建议 6 点前去。', photos: [{ e: '🍖', a: '#FFD29D', b: '#FF9A8B' }, { e: '🍚', a: '#FFF1EB', b: '#ACE0F9' }] },
    { id: 's3', rid: 'lanzhou', user: 'WISE新生', rating: 5, dish: '牛肉拉面', spicy: 1, portion: '偏多', wait: '10 分钟内', date: '2026-11-24', text: '汤头很清，面是现拉的。可以跟老板说“多加香菜”，一碗下去整个人都暖了。', photos: [{ e: '🍜', a: '#FFE6B3', b: '#FFA07A' }] },
    { id: 's4', rid: 'lanzhou', user: '想吃火锅', rating: 4, dish: '大盘鸡', spicy: 2, portion: '偏多', wait: '不用等', date: '2026-11-09', text: '四个人点了一份大盘鸡加皮带面，吃撑了。人均不到一万韩元，很划算。', photos: [] },
    { id: 's5', rid: 'songzi', user: '小鹿同学', rating: 4, dish: '韩式炸酱面', spicy: 0, portion: '适中', wait: '不用等', date: '2026-11-18', text: '是韩国口味的甜炸酱，和国内的不一样，当作体验很有意思。糖醋肉推荐！', photos: [{ e: '🍝', a: '#C9A27E', b: '#6B4F3A' }, { e: '🍤', a: '#FFE29F', b: '#FF719A' }] },
    { id: 's6', rid: 'songzi', user: '奶茶续命', rating: 4, dish: '韩式海鲜辣汤面', spicy: 3, portion: '适中', wait: '10 分钟内', date: '2026-11-02', text: '海鲜给得挺多，辣度对韩国人来说算辣，对川渝同学来说刚刚好。', photos: [] },
    { id: 's7', rid: 'mala', user: '庆州干饭人', rating: 5, dish: '麻辣烫', spicy: 3, portion: '适中', wait: '10 分钟内', date: '2026-11-26', text: '食材很新鲜，选了 400g 大概一万二。三级辣已经很够劲了，宽粉必加！', photos: [{ e: '🥘', a: '#FF7E5F', b: '#FEB47B' }] },
    { id: 's8', rid: 'laojie', user: 'WISE新生', rating: 4, dish: '羊肉串', spicy: 1, portion: '适中', wait: '30 分钟以上', date: '2026-10-31', text: '周末去要排队，但烤串真的香。离学校有点远，适合聚餐打车去。', photos: [{ e: '🍢', a: '#F7971E', b: '#FFD200' }] }
  ]
};
