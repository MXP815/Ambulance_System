import { View, Text } from '@tarojs/components'
import './index.scss'

function Track() {
  return (
    <View className="track">
      <View className="status-card">
        <Text className="status-title">调度单号: DD20240101001</Text>
        <View className="status-steps">
          <View className="step active">
            <View className="step-dot" />
            <Text className="step-text">已接单</Text>
          </View>
          <View className="step active">
            <View className="step-dot" />
            <Text className="step-text">已派车</Text>
          </View>
          <View className="step">
            <View className="step-dot" />
            <Text className="step-text">已到达</Text>
          </View>
          <View className="step">
            <View className="step-dot" />
            <Text className="step-text">已完成</Text>
          </View>
        </View>
      </View>
      
      <View className="info-card">
        <Text className="card-title">车辆信息</Text>
        <View className="info-item">
          <Text className="label">车牌号:</Text>
          <Text className="value">京A12345</Text>
        </View>
        <View className="info-item">
          <Text className="label">司机:</Text>
          <Text className="value">王师傅</Text>
        </View>
        <View className="info-item">
          <Text className="label">预计到达:</Text>
          <Text className="value">5分钟</Text>
        </View>
      </View>
    </View>
  )
}

export default Track
