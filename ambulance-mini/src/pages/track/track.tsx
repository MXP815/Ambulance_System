import React, { useState, useEffect } from 'react'
import { View, Text } from '@tarojs/components'
import './track.css'

export default function Track() {
  const [status, setStatus] = useState(2)

  const steps = [
    { title: '呼叫成功', desc: '已收到您的急救呼叫', time: '10:30' },
    { title: '已派车', desc: '救护车已出发，正在赶往您的位置', time: '10:32' },
    { title: '已到达', desc: '救护人员已到达，正在进行急救', time: '10:45' },
    { title: '已入院', desc: '患者已送往医院', time: '11:20' },
  ]

  return (
    <View className="track-page">
      <View className="status-card">
        <View className="status-header">
          <Text className="status-title">当前状态</Text>
          <Text className="status-badge">已到达</Text>
        </View>
        <View className="status-info">
          <Text className="info-text">预计入院时间：约 11:20</Text>
        </View>
      </View>

      <View className="info-section">
        <Text className="section-title">调度信息</Text>
        <View className="info-row">
          <Text className="info-label">调度单号</Text>
          <Text className="info-value">DD20240612001</Text>
        </View>
        <View className="info-row">
          <Text className="info-label">患者姓名</Text>
          <Text className="info-value">张三</Text>
        </View>
        <View className="info-row">
          <Text className="info-label">救护车辆</Text>
          <Text className="info-value">京A12345</Text>
        </View>
        <View className="info-row">
          <Text className="info-label">随车医生</Text>
          <Text className="info-value">李医生</Text>
        </View>
      </View>

      <View className="progress-section">
        <Text className="section-title">处理进度</Text>
        <View className="timeline">
          {steps.map((step, index) => (
            <View key={index} className={`timeline-item ${index <= status ? 'active' : ''}`}>
              <View className="timeline-dot"></View>
              <View className="timeline-content">
                <View className="timeline-header">
                  <Text className="timeline-title">{step.title}</Text>
                  <Text className="timeline-time">{step.time}</Text>
                </View>
                <Text className="timeline-desc">{step.desc}</Text>
              </View>
              {index < steps.length - 1 && <View className="timeline-line"></View>}
            </View>
          ))}
        </View>
      </View>
    </View>
  )
}
