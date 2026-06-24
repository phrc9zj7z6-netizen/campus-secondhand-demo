const methods = {
  dorm_pickup: '宿舍楼下自提',
  campus_meet: '校内指定地点见面',
  campus_delivery: '校园配送',
  locker_pickup: '驿站/快递柜自取'
};

const categories = ['全部', '教材资料', '数码电子', '生活用品', '服饰鞋包', '运动户外', '其他'];
const schools = {
  海南大学: ['海甸校区', '城西校区', '儋州校区'],
  示例大学: ['主校区', '东校区'],
  南海理工大学: ['湖畔校区', '大学城校区']
};
const conditions = ['全新', '几乎全新', '轻微使用', '正常使用'];
const timeSlots = ['09:00-10:00', '12:00-13:00', '15:00-16:00', '18:00-19:00', '20:00-21:00'];

function productImage(title, bg, fg) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="620" viewBox="0 0 900 620">
    <rect width="900" height="620" fill="${bg}"/>
    <circle cx="720" cy="120" r="84" fill="#ffffff" opacity=".35"/>
    <rect x="90" y="135" width="360" height="260" rx="28" fill="#ffffff" opacity=".78"/>
    <rect x="130" y="180" width="280" height="34" rx="17" fill="${fg}" opacity=".22"/>
    <rect x="130" y="240" width="230" height="34" rx="17" fill="${fg}" opacity=".22"/>
    <rect x="130" y="300" width="170" height="34" rx="17" fill="${fg}" opacity=".22"/>
    <text x="90" y="500" font-family="Arial, sans-serif" font-size="54" font-weight="700" fill="${fg}">${title}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const demoProducts = [
  {
    id: 1,
    title: '数据结构教材第 2 版',
    price: 25,
    description: '课程结束出教材，少量笔记，适合计算机学院同学复习和预习。',
    category: '教材资料',
    condition: '轻微使用',
    school: '海南大学',
    campus: '海甸校区',
    place: '三食堂门口',
    methods: ['dorm_pickup', 'campus_meet'],
    availableDate: '2026-06-25',
    availableSlot: '18:00-19:00',
    seller: { name: '林同学', verified: true, role: '已认证学生', deals: 18, goodRate: 98, credit: 96 },
    image: productImage('数据结构教材', '#e8f1ff', '#1d4ed8'),
    createdAt: Date.now() - 86400000
  },
  {
    id: 2,
    title: '蓝牙机械键盘 84 键',
    price: 89,
    description: '宿舍桌面升级换下，连接稳定，附带充电线和备用键帽。',
    category: '数码电子',
    condition: '几乎全新',
    school: '海南大学',
    campus: '海甸校区',
    place: '学生公寓 9 栋楼下',
    methods: ['campus_meet', 'locker_pickup'],
    availableDate: '2026-06-26',
    availableSlot: '20:00-21:00',
    seller: { name: '阿舟', verified: true, role: '校园用户', deals: 12, goodRate: 95, credit: 92 },
    image: productImage('蓝牙键盘', '#e9fbf0', '#047857'),
    createdAt: Date.now() - 43200000
  },
  {
    id: 3,
    title: '宿舍折叠小桌',
    price: 32,
    description: '可放床上使用，边角完整，适合备考周和追剧。',
    category: '生活用品',
    condition: '正常使用',
    school: '示例大学',
    campus: '主校区',
    place: '北门快递柜',
    methods: ['dorm_pickup', 'campus_delivery', 'locker_pickup'],
    availableDate: '2026-06-25',
    availableSlot: '12:00-13:00',
    seller: { name: '小许', verified: false, role: '微信登录用户', deals: 5, goodRate: 90, credit: 84 },
    image: productImage('折叠小桌', '#fff4df', '#b45309'),
    createdAt: Date.now() - 7200000
  },
  {
    id: 4,
    title: '羽毛球拍双拍套装',
    price: 66,
    description: '体育课和社团活动都够用，含拍套，线还比较紧。',
    category: '运动户外',
    condition: '轻微使用',
    school: '南海理工大学',
    campus: '湖畔校区',
    place: '体育馆西门',
    methods: ['campus_meet'],
    availableDate: '2026-06-27',
    availableSlot: '15:00-16:00',
    seller: { name: '周周', verified: true, role: '已认证学生', deals: 21, goodRate: 100, credit: 99 },
    image: productImage('羽毛球拍', '#f1edff', '#6d28d9'),
    createdAt: Date.now() - 3600000
  }
];

const defaultUser = {
  identity: '游客',
  school: '海南大学',
  campus: '海甸校区',
  college: '信息与通信工程学院',
  deals: 7,
  goodRate: 96,
  credit: 91,
  verifiedName: ''
};

export { categories, conditions, demoProducts, methods, schools, timeSlots, defaultUser };
