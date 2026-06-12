import React from 'react'
import { View, Text, Image } from '@tarojs/components'
import './mine.css'

export default function Mine() {
  const menuItems = [
    { icon: '👤', title: '个人信息', path: '' },
    { icon: '📋', title: '健康档案', path: '' },
    { icon: '🔔', title: '消息通知', path: '' },
    { icon: '⚙️', title: '设置', path: '' },
    { icon: '❓', title: '帮助与反馈', path: '' },
  ]

  return (
    <View className="mine-page">
      <View className="profile-section">
        <View className="profile-bg"></View>
        <View className="profile-content">
          <View className="avatar">
            <Text style={{ fontSize: 40 }}>👤</Text>
          </View>
          <Text className="nickname">张三</Text>
          <Text className="phone">138****8000</Text>
        </View>
      </View>

      <View className="menu-section">
        {menuItems.map((item, index) => (
          <View key={index} className="menu-item">
            <View className="menu-left">
              <Text className="menu-icon">{item.icon}</Text>
              <Text className="menu-title">{item.title}</Text>
            </View>
            <Text className="menu-arrow">›</Text>
          </View>
        ))}
      </View>

      <View className="logout-section">
        <View className="logout-btn">
          <Text className="logout-text">退出登录</Text>
        </View>
      </View>
    </View>
  )
}
