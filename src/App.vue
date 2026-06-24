<template>
  <main class="phone-shell">
    <header class="topbar">
      <button v-if="canBack" class="icon-btn" @click="goBack">‹</button>
      <div>
        <strong>{{ pageTitle }}</strong>
        <span>{{ subtitle }}</span>
      </div>
      <button class="ghost-btn" @click="resetDemo">重置</button>
    </header>

    <section v-if="page === 'home'" class="screen">
      <div class="hero">
        <div>
          <p>同校交易 · 身份可信 · 预约取货</p>
          <h1>校园二手市集</h1>
        </div>
        <span>{{ filteredProducts.length }} 件</span>
      </div>

      <div class="search-card">
        <input v-model="filters.keyword" placeholder="搜索教材、键盘、生活用品" />
        <select v-model="filters.school">
          <option value="">全部学校</option>
          <option v-for="school in schoolNames" :key="school" :value="school">{{ school }}</option>
        </select>
        <select v-model="filters.campus">
          <option value="">全部校区</option>
          <option v-for="campus in campusOptions" :key="campus" :value="campus">{{ campus }}</option>
        </select>
      </div>

      <div class="chips">
        <button
          v-for="category in categories"
          :key="category"
          :class="{ active: filters.category === category }"
          @click="filters.category = category"
        >
          {{ category }}
        </button>
      </div>

      <article v-for="product in filteredProducts" :key="product.id" class="product-card" @click="openDetail(product.id)">
        <img :src="product.image" :alt="product.title" />
        <div class="product-info">
          <div class="line">
            <h3>{{ product.title }}</h3>
            <span class="badge">{{ product.condition }}</span>
          </div>
          <p>{{ product.description }}</p>
          <div class="line">
            <strong class="price">￥{{ product.price }}</strong>
            <span>{{ product.school }} · {{ product.campus }}</span>
          </div>
        </div>
      </article>

      <div v-if="!filteredProducts.length" class="empty">没有找到商品，换个关键词试试。</div>
    </section>

    <section v-if="page === 'detail' && currentProduct" class="screen detail-screen">
      <img class="detail-image" :src="currentProduct.image" :alt="currentProduct.title" />
      <div class="panel detail-main">
        <div class="line">
          <strong class="price big">￥{{ currentProduct.price }}</strong>
          <span class="badge">{{ currentProduct.category }}</span>
        </div>
        <h2>{{ currentProduct.title }}</h2>
        <p>{{ currentProduct.description }}</p>
        <div class="seller-card">
          <div>
            <strong>{{ currentProduct.seller.name }}</strong>
            <span>{{ currentProduct.seller.role }}</span>
          </div>
          <b v-if="currentProduct.seller.verified">学生认证</b>
        </div>
        <div class="stats">
          <div><strong>{{ currentProduct.seller.deals }}</strong><span>成交次数</span></div>
          <div><strong>{{ currentProduct.seller.goodRate }}%</strong><span>好评率</span></div>
          <div><strong>{{ currentProduct.seller.credit }}</strong><span>信用分</span></div>
        </div>
        <div class="method-list">
          <span v-for="method in currentProduct.methods" :key="method">{{ methods[method] }}</span>
        </div>
      </div>
      <div class="bottom-actions">
        <button @click="toggleFavorite(currentProduct.id)">{{ isFavorite(currentProduct.id) ? '已收藏' : '收藏' }}</button>
        <button @click="chatOpen = true">咨询卖家</button>
        <button class="primary" @click="goBooking(currentProduct.id)">立即预约取货</button>
      </div>
    </section>

    <section v-if="page === 'publish'" class="screen">
      <form class="panel form" @submit.prevent="publishProduct">
        <label>商品名称<input v-model="publishForm.title" required placeholder="例如：考研英语真题" /></label>
        <label>价格<input v-model.number="publishForm.price" required type="number" min="1" /></label>
        <label>描述<textarea v-model="publishForm.description" required placeholder="描述成色、配件、适用课程等"></textarea></label>
        <label>分类<select v-model="publishForm.category"><option v-for="item in categories.slice(1)" :key="item">{{ item }}</option></select></label>
        <label>新旧程度<select v-model="publishForm.condition"><option v-for="item in conditions" :key="item">{{ item }}</option></select></label>
        <label>学校<select v-model="publishForm.school"><option v-for="school in schoolNames" :key="school">{{ school }}</option></select></label>
        <label>校区<select v-model="publishForm.campus"><option v-for="campus in schools[publishForm.school]" :key="campus">{{ campus }}</option></select></label>
        <label>交易地点<input v-model="publishForm.place" required placeholder="如：宿舍楼下 / 图书馆门口" /></label>
        <div class="field-title">支持的交易方式</div>
        <label v-for="(label, key) in methods" :key="key" class="check-row">
          <input v-model="publishForm.methods" type="checkbox" :value="key" /> {{ label }}
        </label>
        <label>可预约日期<input v-model="publishForm.availableDate" type="date" /></label>
        <label>可预约时间<select v-model="publishForm.availableSlot"><option v-for="slot in timeSlots" :key="slot">{{ slot }}</option></select></label>
        <button class="primary submit">发布商品</button>
      </form>
    </section>

    <section v-if="page === 'booking' && currentProduct" class="screen">
      <div class="panel booking-product">
        <img :src="currentProduct.image" :alt="currentProduct.title" />
        <div>
          <strong>{{ currentProduct.title }}</strong>
          <span class="price">￥{{ currentProduct.price }}</span>
        </div>
      </div>
      <form class="panel form" @submit.prevent="confirmBooking">
        <label>交易方式<select v-model="bookingForm.method"><option v-for="method in currentProduct.methods" :key="method" :value="method">{{ methods[method] }}</option></select></label>
        <label>学校<select v-model="bookingForm.school"><option v-for="school in schoolNames" :key="school">{{ school }}</option></select></label>
        <label>校区<select v-model="bookingForm.campus"><option v-for="campus in schools[bookingForm.school]" :key="campus">{{ campus }}</option></select></label>
        <label>具体地点<input v-model="bookingForm.place" required /></label>
        <label>日期<input v-model="bookingForm.date" type="date" required /></label>
        <label>时间段<select v-model="bookingForm.slot"><option v-for="slot in timeSlots" :key="slot">{{ slot }}</option></select></label>
        <button class="primary submit">确认预约</button>
      </form>
    </section>

    <section v-if="page === 'orders'" class="screen">
      <article v-for="order in orders" :key="order.id" class="panel order-card">
        <div class="line">
          <h3>{{ order.productTitle }}</h3>
          <span class="badge status">{{ order.status }}</span>
        </div>
        <p>{{ order.date }} {{ order.slot }}</p>
        <p>{{ order.school }} · {{ order.campus }} · {{ order.place }}</p>
        <p>{{ methods[order.method] }}</p>
        <div class="actions-inline">
          <button v-if="order.status !== '已完成'" @click="completeOrder(order.id)">确认完成</button>
          <button @click="reviewOrder(order.id)">评价卖家</button>
        </div>
      </article>
      <div v-if="!orders.length" class="empty">还没有订单，去首页预约一个商品吧。</div>
    </section>

    <section v-if="page === 'profile'" class="screen">
      <div class="panel profile-card">
        <div>
          <p>当前身份</p>
          <h2>{{ user.identity }}</h2>
          <span v-if="user.verifiedName">{{ user.verifiedName }}</span>
        </div>
        <button class="primary" @click="page = 'auth'">去认证</button>
      </div>
      <div class="identity-switch">
        <button v-for="item in identities" :key="item" :class="{ active: user.identity === item }" @click="switchIdentity(item)">
          {{ item }}
        </button>
      </div>
      <div class="panel info-list">
        <p><b>学校</b><span>{{ user.school }}</span></p>
        <p><b>校区</b><span>{{ user.campus }}</span></p>
        <p><b>学院</b><span>{{ user.college }}</span></p>
      </div>
      <div class="stats profile-stats">
        <div><strong>{{ user.deals }}</strong><span>成交次数</span></div>
        <div><strong>{{ user.goodRate }}%</strong><span>好评率</span></div>
        <div><strong>{{ user.credit }}</strong><span>信用分</span></div>
      </div>
      <button class="wide-btn" @click="toast('收藏商品数：' + favorites.length)">查看收藏</button>
    </section>

    <section v-if="page === 'auth'" class="screen">
      <div class="panel auth-panel">
        <h2>身份认证</h2>
        <p>选择一种方式完成模拟认证，不会上传真实文件。</p>
        <button v-for="item in authMethods" :key="item" :class="{ active: authForm.method === item }" @click="authForm.method = item">
          {{ item }}
        </button>
        <input v-model="authForm.college" placeholder="学院，例如：信息与通信工程学院" />
        <button class="primary submit" @click="completeAuth">模拟认证成功</button>
      </div>
    </section>

    <div v-if="chatOpen" class="modal-mask" @click.self="chatOpen = false">
      <div class="chat-box">
        <div class="line">
          <strong>咨询卖家</strong>
          <button class="icon-btn" @click="chatOpen = false">×</button>
        </div>
        <div class="chat-body">
          <p class="seller-msg">你好，商品还在，可以按预约时间交易。</p>
          <p v-for="msg in chatMessages" :key="msg" class="buyer-msg">{{ msg }}</p>
        </div>
        <div class="chat-input">
          <input v-model="chatText" placeholder="输入咨询内容" @keyup.enter="sendChat" />
          <button class="primary" @click="sendChat">发送</button>
        </div>
      </div>
    </div>

    <div v-if="toastText" class="toast">{{ toastText }}</div>

    <nav v-if="showTabs" class="tabbar">
      <button :class="{ active: page === 'home' }" @click="page = 'home'">首页</button>
      <button :class="{ active: page === 'publish' }" @click="page = 'publish'">发布</button>
      <button :class="{ active: page === 'orders' }" @click="page = 'orders'">订单</button>
      <button :class="{ active: page === 'profile' }" @click="page = 'profile'">我的</button>
    </nav>
  </main>
</template>

<script setup>
import { computed, reactive, ref, watch } from 'vue';
import { categories, conditions, defaultUser, demoProducts, methods, schools, timeSlots } from './mock';

const STORAGE_KEY = 'campus-secondhand-h5-demo';
const identities = ['游客', '微信登录用户', '校园用户', '已认证学生'];
const authMethods = ['校园卡认证', '邀请码认证', '学生证认证'];

const saved = loadState();
const page = ref('home');
const selectedProductId = ref(null);
const chatOpen = ref(false);
const chatText = ref('');
const chatMessages = ref([]);
const toastText = ref('');

const products = ref(saved.products);
const orders = ref(saved.orders);
const favorites = ref(saved.favorites);
const user = reactive(saved.user);

const filters = reactive({ keyword: '', category: '全部', school: '海南大学', campus: '' });
const publishForm = reactive(makePublishForm());
const bookingForm = reactive(makeBookingForm());
const authForm = reactive({ method: '校园卡认证', college: user.college });

const schoolNames = computed(() => Object.keys(schools));
const campusOptions = computed(() => (filters.school ? schools[filters.school] : Object.values(schools).flat()));
const currentProduct = computed(() => products.value.find((item) => item.id === selectedProductId.value));
const showTabs = computed(() => ['home', 'publish', 'orders', 'profile'].includes(page.value));
const canBack = computed(() => ['detail', 'booking', 'auth'].includes(page.value));
const subtitle = computed(() => (page.value === 'home' ? 'H5 预览版' : '本地 Mock 数据'));
const pageTitle = computed(() => {
  const titles = { home: '校园二手', detail: '商品详情', publish: '发布商品', booking: '预约取货', orders: '我的订单', profile: '个人中心', auth: '身份认证' };
  return titles[page.value];
});

const filteredProducts = computed(() => {
  const keyword = filters.keyword.trim().toLowerCase();
  return products.value
    .filter((item) => !keyword || `${item.title}${item.description}`.toLowerCase().includes(keyword))
    .filter((item) => filters.category === '全部' || item.category === filters.category)
    .filter((item) => !filters.school || item.school === filters.school)
    .filter((item) => !filters.campus || item.campus === filters.campus)
    .sort((a, b) => b.createdAt - a.createdAt);
});

watch(
  [products, orders, favorites, () => ({ ...user })],
  saveState,
  { deep: true }
);

watch(
  () => filters.school,
  () => {
    filters.campus = '';
  }
);

watch(
  () => publishForm.school,
  () => {
    publishForm.campus = schools[publishForm.school][0];
  }
);

watch(
  () => bookingForm.school,
  () => {
    bookingForm.campus = schools[bookingForm.school][0];
  }
);

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) return JSON.parse(raw);
  return {
    products: demoProducts,
    orders: [],
    favorites: [],
    user: defaultUser
  };
}

function saveState() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      products: products.value,
      orders: orders.value,
      favorites: favorites.value,
      user: { ...user }
    })
  );
}

function makePublishForm() {
  return {
    title: '',
    price: 50,
    description: '',
    category: '教材资料',
    condition: '轻微使用',
    school: '海南大学',
    campus: '海甸校区',
    place: '三食堂门口',
    methods: ['campus_meet'],
    availableDate: '2026-06-25',
    availableSlot: '18:00-19:00'
  };
}

function makeBookingForm() {
  return {
    method: 'campus_meet',
    school: '海南大学',
    campus: '海甸校区',
    place: '三食堂门口',
    date: '2026-06-25',
    slot: '18:00-19:00'
  };
}

function openDetail(id) {
  selectedProductId.value = id;
  page.value = 'detail';
}

function goBooking(id) {
  selectedProductId.value = id;
  Object.assign(bookingForm, {
    method: currentProduct.value.methods[0],
    school: currentProduct.value.school,
    campus: currentProduct.value.campus,
    place: currentProduct.value.place,
    date: currentProduct.value.availableDate,
    slot: currentProduct.value.availableSlot
  });
  page.value = 'booking';
}

function publishProduct() {
  if (!publishForm.methods.length) {
    toast('至少选择一种交易方式');
    return;
  }

  const next = {
    ...publishForm,
    id: Date.now(),
    price: Number(publishForm.price),
    seller: { name: '我', verified: user.identity === '已认证学生', role: user.identity, deals: user.deals, goodRate: user.goodRate, credit: user.credit },
    image: makeLocalImage(publishForm.title),
    createdAt: Date.now()
  };
  products.value = [next, ...products.value];
  Object.assign(publishForm, makePublishForm());
  toast('发布成功，商品已出现在首页');
  page.value = 'home';
}

function confirmBooking() {
  const order = {
    id: Date.now(),
    productId: currentProduct.value.id,
    productTitle: currentProduct.value.title,
    method: bookingForm.method,
    school: bookingForm.school,
    campus: bookingForm.campus,
    place: bookingForm.place,
    date: bookingForm.date,
    slot: bookingForm.slot,
    status: '待卖家确认'
  };
  orders.value = [order, ...orders.value];
  toast('预约成功，已生成模拟订单');
  setTimeout(() => {
    const found = orders.value.find((item) => item.id === order.id);
    if (found && found.status === '待卖家确认') found.status = '预约成功';
  }, 900);
  page.value = 'orders';
}

function completeOrder(id) {
  const order = orders.value.find((item) => item.id === id);
  if (order) {
    order.status = '已完成';
    user.deals += 1;
    user.credit = Math.min(100, user.credit + 1);
    toast('订单已完成');
  }
}

function reviewOrder(id) {
  const order = orders.value.find((item) => item.id === id);
  if (!order) return;
  toast(order.status === '已完成' ? '评价成功：卖家准时、物品真实' : '请完成订单后再评价');
}

function toggleFavorite(id) {
  if (favorites.value.includes(id)) {
    favorites.value = favorites.value.filter((item) => item !== id);
    toast('已取消收藏');
  } else {
    favorites.value = [...favorites.value, id];
    toast('已收藏');
  }
}

function isFavorite(id) {
  return favorites.value.includes(id);
}

function sendChat() {
  if (!chatText.value.trim()) {
    toast('请输入咨询内容');
    return;
  }
  chatMessages.value.push(chatText.value.trim());
  chatText.value = '';
  toast('消息已发送');
}

function switchIdentity(identity) {
  user.identity = identity;
  if (identity !== '已认证学生') user.verifiedName = '';
  toast(`已切换为${identity}`);
}

function completeAuth() {
  user.identity = '已认证学生';
  user.school = '海南大学';
  user.campus = '海甸校区';
  user.college = authForm.college || '信息与通信工程学院';
  user.verifiedName = '海南大学认证学生';
  user.credit = Math.max(user.credit, 95);
  toast(`${authForm.method}成功`);
  page.value = 'profile';
}

function goBack() {
  page.value = page.value === 'auth' ? 'profile' : 'home';
}

function resetDemo() {
  localStorage.removeItem(STORAGE_KEY);
  products.value = demoProducts;
  orders.value = [];
  favorites.value = [];
  Object.assign(user, defaultUser);
  page.value = 'home';
  toast('演示数据已重置');
}

function toast(message) {
  toastText.value = message;
  window.clearTimeout(toast.timer);
  toast.timer = window.setTimeout(() => {
    toastText.value = '';
  }, 1800);
}

function makeLocalImage(title) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="620"><rect width="900" height="620" fill="#eaf7ff"/><rect x="92" y="140" width="360" height="270" rx="30" fill="#fff"/><text x="90" y="500" font-family="Arial" font-size="54" font-weight="700" fill="#075985">${title}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
</script>
