import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import App from '../src/App.vue'

describe('App.vue', () => {
  it('renders header with logo and navigation', () => {
    const wrapper = mount(App)

    // 测试 Logo
    expect(wrapper.find('.logo').exists()).toBe(true)
    expect(wrapper.find('.logo-text').text()).toBe('AT网球')

    // 测试导航链接
    expect(wrapper.findAll('.nav-item').length).toBe(4)
    expect(wrapper.find('.nav-item:first-child').text()).toBe('首页')
    expect(wrapper.find('.nav-item:nth-child(2)').text()).toBe('服务')
    expect(wrapper.find('.nav-item:nth-child(3)').text()).toBe('活动')
    expect(wrapper.find('.nav-item:nth-child(4)').text()).toBe('下载')
  })

  it('renders banner section correctly', () => {
    const wrapper = mount(App)

    expect(wrapper.find('#home').exists()).toBe(true)
    expect(wrapper.find('.banner').exists()).toBe(true)
    expect(wrapper.find('.banner-content h1').text()).toBe('专业网球服务平台')
    expect(wrapper.find('.banner-content p').text()).toBe('找教练、订场地、约球友，尽在AT网球')
  })

  it('renders all 6 service cards', () => {
    const wrapper = mount(App)

    const serviceCards = wrapper.findAll('.service-card')
    expect(serviceCards.length).toBe(6)

    // 验证服务名称
    const serviceNames = serviceCards.map(card => card.find('.service-name').text())
    expect(serviceNames).toContain('找教练')
    expect(serviceNames).toContain('找场地')
    expect(serviceNames).toContain('订场')
    expect(serviceNames).toContain('约球')
    expect(serviceNames).toContain('赛事')
    expect(serviceNames).toContain('青训')
  })

  it('renders service descriptions', () => {
    const wrapper = mount(App)

    const serviceDescs = wrapper.findAll('.service-card .service-desc')
    expect(serviceDescs[0].text()).toBe('专业网球教练团队')
    expect(serviceDescs[1].text()).toBe('优质网球场馆')
    expect(serviceDescs[2].text()).toBe('在线预约场地')
  })

  it('renders activities section with 3 cards', () => {
    const wrapper = mount(App)

    const activityCards = wrapper.findAll('.activity-card')
    expect(activityCards.length).toBe(3)

    // 验证活动标题
    const activityTitles = activityCards.map(card => card.find('h3').text())
    expect(activityTitles).toContain('周末网球公开赛')
    expect(activityTitles).toContain('青少年网球体验课')
    expect(activityTitles).toContain('夜间网球训练营')
  })

  it('renders activity card details', () => {
    const wrapper = mount(App)

    const firstActivity = wrapper.find('.activity-card')
    expect(firstActivity.find('.activity-tag').text()).toBe('赛事')
    expect(firstActivity.find('.activity-info h3').text()).toBe('周末网球公开赛')
    expect(firstActivity.find('.activity-info p').text()).toBe('业余网球爱好者交流赛')
    expect(firstActivity.find('.activity-meta span:first-child').text()).toBe('南湖网球中心')
    expect(firstActivity.find('.activity-meta span:last-child').text()).toBe('¥50/人')
  })

  it('renders download section correctly', () => {
    const wrapper = mount(App)

    expect(wrapper.find('#download').exists()).toBe(true)
    expect(wrapper.find('.download-info h2').text()).toBe('扫码下载AT网球小程序')
    expect(wrapper.find('.download-info p').text()).toBe('随时随地预约场地、找教练、约球友')

    // 验证功能列表
    const featureItems = wrapper.findAll('.feature-list li')
    expect(featureItems.length).toBe(4)
    expect(featureItems[0].text()).toContain('在线订场')
    expect(featureItems[1].text()).toContain('专业教练')
    expect(featureItems[2].text()).toContain('轻松约球')
    expect(featureItems[3].text()).toContain('赛事报名')
  })

  it('renders QR code image', () => {
    const wrapper = mount(App)

    const qrImage = wrapper.find('.download-qr img')
    expect(qrImage.exists()).toBe(true)
    expect(qrImage.attributes('alt')).toBe('AT网球小程序二维码')
  })

  it('renders footer with copyright', () => {
    const wrapper = mount(App)

    expect(wrapper.find('.footer').exists()).toBe(true)
    expect(wrapper.find('.footer p').text()).toContain('AT网球')
    expect(wrapper.find('.footer p').text()).toContain('2026')
  })

  it('navigation links have correct href attributes', () => {
    const wrapper = mount(App)

    const navItems = wrapper.findAll('.nav-item')
    expect(navItems[0].attributes('href')).toBe('#home')
    expect(navItems[1].attributes('href')).toBe('#services')
    expect(navItems[2].attributes('href')).toBe('#activities')
    expect(navItems[3].attributes('href')).toBe('#download')
  })

  it('services section has correct structure', () => {
    const wrapper = mount(App)

    expect(wrapper.find('#services').exists()).toBe(true)
    expect(wrapper.find('.services .section-title').text()).toBe('核心服务')
  })

  it('activities section has correct structure', () => {
    const wrapper = mount(App)

    expect(wrapper.find('#activities').exists()).toBe(true)
    expect(wrapper.find('.activities .section-title').text()).toBe('热门活动')
  })

  it('app component renders correctly', () => {
    const wrapper = mount(App)

    // 验证主容器存在
    expect(wrapper.find('.app').exists()).toBe(true)

    // 验证所有主要区块都存在
    expect(wrapper.find('.header').exists()).toBe(true)
    expect(wrapper.find('.banner').exists()).toBe(true)
    expect(wrapper.find('.services').exists()).toBe(true)
    expect(wrapper.find('.activities').exists()).toBe(true)
    expect(wrapper.find('.download').exists()).toBe(true)
    expect(wrapper.find('.footer').exists()).toBe(true)
  })
})
