import { View, Text, Button } from '@tarojs/components'
import './index.scss'

function Mine() {
  return (
    <View className="mine">
      <View className="user-info">
        <View className="avatar">
          <Text className="avatar-text">用</Text>
        </View>
        <Text className="username">用户名称</Text>
        <Text className="phone">138****8888</Text>
      </View>
      
      <View className="menu-list">
        <View className="menu-item">
          <Text className="menu-text">个人信息</Text>
          <Text className="arrow">›</Text>
        </View>
        <View className="menu-item">
          <Text className="menu-text">紧急联系人</Text>
          <Text className="arrow">›</Text>
        </View>
        <View className="menu-item">
          <Text className="menu-text">设置</Text>
          <Text className="arrow">›</Text>
        </View>
      </View>
      
      <Button className="logout-btn">退出登录</Button>
    </View>
  )
}

export default Mine
