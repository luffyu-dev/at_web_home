<template>
  <div class="app">
    <!-- 顶部导航 -->
    <header class="header">
      <div class="header-content">
        <div class="logo">
          <span class="logo-icon">🎾</span>
          <span class="logo-text">AT网球</span>
        </div>
        <nav class="nav">
          <a href="#home" class="nav-item active">首页</a>
          <a href="#services" class="nav-item">服务</a>
          <a href="#activities" class="nav-item">活动</a>
          <a href="#download" class="nav-item">下载</a>
        </nav>
      </div>
    </header>

    <!-- Banner区域 -->
    <section id="home" class="banner">
      <div class="banner-slider">
        <div class="banner-slide active">
          <div class="banner-content">
            <h1>专业网球服务平台</h1>
            <p>找教练、订场地、约球友，尽在AT网球</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 功能入口 -->
    <section id="services" class="services">
      <div class="container">
        <h2 class="section-title">核心服务</h2>
        <div class="service-grid">
          <div v-for="service in services" :key="service.id" class="service-card">
            <div class="service-icon">{{ service.icon }}</div>
            <div class="service-name">{{ service.name }}</div>
            <div class="service-desc">{{ service.desc }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- 热门活动 -->
    <section id="activities" class="activities">
      <div class="container">
        <h2 class="section-title">热门活动</h2>
        <div class="activity-grid">
          <div v-for="activity in activities" :key="activity.id" class="activity-card">
            <div class="activity-image" :style="{ backgroundColor: activity.color }">
              <span class="activity-tag">{{ activity.tag }}</span>
            </div>
            <div class="activity-info">
              <h3>{{ activity.title }}</h3>
              <p>{{ activity.desc }}</p>
              <div class="activity-meta">
                <span>{{ activity.location }}</span>
                <span>{{ activity.price }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 下载区域 -->
    <section id="download" class="download">
      <div class="container">
        <div class="download-content">
          <div class="download-info">
            <h2>扫码下载AT网球小程序</h2>
            <p>随时随地预约场地、找教练、约球友</p>
            <ul class="feature-list">
              <li>🏟️ 在线订场</li>
              <li>👨‍🏫 专业教练</li>
              <li>🎾 轻松约球</li>
              <li>🏆 赛事报名</li>
            </ul>
          </div>
          <div class="download-qr">
            <img src="/image/logo/下载.png" alt="AT网球小程序二维码" />
          </div>
        </div>
      </div>
    </section>

    <!-- 页脚 -->
    <footer class="footer">
      <div class="container">
        <p>&copy; 2026 AT网球. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
const services = [
  { id: 1, icon: '👨‍🏫', name: '找教练', desc: '专业网球教练团队' },
  { id: 2, icon: '🏟️', name: '找场地', desc: '优质网球场馆' },
  { id: 3, icon: '📅', name: '订场', desc: '在线预约场地' },
  { id: 4, icon: '🎾', name: '约球', desc: '球友即时约战' },
  { id: 5, icon: '🏆', name: '赛事', desc: '精彩赛事活动' },
  { id: 6, icon: '👶', name: '青训', desc: '青少年网球培训' }
]

const activities = [
  {
    id: 1,
    title: '周末网球公开赛',
    desc: '业余网球爱好者交流赛',
    location: '南湖网球中心',
    price: '¥50/人',
    tag: '赛事',
    color: '#005335'
  },
  {
    id: 2,
    title: '青少年网球体验课',
    desc: '6-12岁儿童网球启蒙',
    location: '各教学点',
    price: '免费',
    tag: '青训',
    color: '#007a4d'
  },
  {
    id: 3,
    title: '夜间网球训练营',
    desc: '专业教练指导晚间训练',
    location: '体育中心',
    price: '¥100/次',
    tag: '培训',
    color: '#009963'
  }
]
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --primary-color: #005335;
  --secondary-color: #007a4d;
  --text-dark: #333;
  --text-light: #666;
  --bg-light: #f5f5f5;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  color: var(--text-dark);
  line-height: 1.6;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* 顶部导航 */
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  z-index: 1000;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 24px;
  font-weight: bold;
  color: var(--primary-color);
}

.logo-icon {
  font-size: 28px;
}

.nav {
  display: flex;
  gap: 30px;
}

.nav-item {
  text-decoration: none;
  color: var(--text-dark);
  font-size: 15px;
  transition: color 0.3s;
}

.nav-item:hover,
.nav-item.active {
  color: var(--primary-color);
}

/* Banner区域 */
.banner {
  margin-top: 60px;
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
  min-height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.banner::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 600px;
  height: 600px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 50%;
}

.banner::after {
  content: '';
  position: absolute;
  bottom: -30%;
  left: -10%;
  width: 400px;
  height: 400px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 50%;
}

.banner-content {
  text-align: center;
  color: white;
  z-index: 1;
  padding: 20px;
}

.banner-content h1 {
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 16px;
  letter-spacing: 2px;
}

.banner-content p {
  font-size: 20px;
  opacity: 0.9;
}

/* 服务区域 */
.services {
  padding: 80px 0;
  background: var(--bg-light);
}

.section-title {
  text-align: center;
  font-size: 32px;
  color: var(--text-dark);
  margin-bottom: 50px;
  position: relative;
}

.section-title::after {
  content: '';
  display: block;
  width: 60px;
  height: 4px;
  background: var(--primary-color);
  margin: 16px auto 0;
  border-radius: 2px;
}

.service-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 20px;
}

.service-card {
  background: white;
  padding: 30px 20px;
  border-radius: 12px;
  text-align: center;
  transition: all 0.3s;
  cursor: pointer;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.service-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 83, 53, 0.15);
}

.service-icon {
  font-size: 40px;
  margin-bottom: 16px;
}

.service-name {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-dark);
  margin-bottom: 8px;
}

.service-desc {
  font-size: 13px;
  color: var(--text-light);
}

/* 活动区域 */
.activities {
  padding: 80px 0;
  background: white;
}

.activity-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

.activity-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s;
}

.activity-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 30px rgba(0, 83, 53, 0.15);
}

.activity-image {
  height: 160px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.activity-tag {
  position: absolute;
  top: 16px;
  left: 16px;
  background: rgba(255, 255, 255, 0.9);
  color: var(--primary-color);
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}

.activity-info {
  padding: 20px;
}

.activity-info h3 {
  font-size: 18px;
  margin-bottom: 8px;
  color: var(--text-dark);
}

.activity-info p {
  font-size: 14px;
  color: var(--text-light);
  margin-bottom: 12px;
}

.activity-meta {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--primary-color);
  font-weight: 600;
}

/* 下载区域 */
.download {
  padding: 80px 0;
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
}

.download-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 80px;
  color: white;
}

.download-info h2 {
  font-size: 36px;
  margin-bottom: 16px;
}

.download-info p {
  font-size: 18px;
  opacity: 0.9;
  margin-bottom: 30px;
}

.feature-list {
  list-style: none;
}

.feature-list li {
  font-size: 16px;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.download-qr {
  background: white;
  padding: 20px;
  border-radius: 16px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.download-qr img {
  width: 180px;
  height: 180px;
  display: block;
}

/* 页脚 */
.footer {
  background: #1a1a1a;
  color: white;
  padding: 30px 0;
  text-align: center;
}

.footer p {
  opacity: 0.7;
  font-size: 14px;
}

/* 响应式 */
@media (max-width: 992px) {
  .service-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .activity-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .download-content {
    flex-direction: column;
    gap: 40px;
    text-align: center;
  }

  .feature-list {
    display: inline-block;
    text-align: left;
  }
}

@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    gap: 15px;
  }

  .nav {
    gap: 20px;
  }

  .banner-content h1 {
    font-size: 32px;
  }

  .banner-content p {
    font-size: 16px;
  }

  .service-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .activity-grid {
    grid-template-columns: 1fr;
  }

  .section-title {
    font-size: 24px;
  }

  .download-info h2 {
    font-size: 28px;
  }
}
</style>
