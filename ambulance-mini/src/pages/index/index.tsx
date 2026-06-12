import { View, Text, Button } from '@tarojs/components'
import Taro from '@tarojs/taro'
import './index.scss'

function Index() {
  const handleCall = () => {
    Taro.navigateTo({ url: '/pages/call/index' })
  }

  return (
    <View className="index">
      <View className="header">
        <Text className="title">急救系统</Text>
        <Text className="subtitle">一键呼叫，快速救援</Text>
      </View>
      
      <View className="emergency-btn">
        <Button type="primary" className="call-btn" onClick={handleCall}>
          <Text className="btn-text">呼叫急救</Text>
        </Button>
      </View>
      
      <View className="tips">
        <Text className="tip-title">急救知识</Text>
        <View className="tip-item">
          <Text>1. 保持冷静，准确描述位置</Text>
        </View>
        <View className="tip-item">
          <Text>2. 说明患者症状和意识状态</Text>
        </View>
        <View className="tip-item">
          <Text>3. 保持电话畅通</Text>
        </View>
      </View>
    </View>
  )
}

export default Index
