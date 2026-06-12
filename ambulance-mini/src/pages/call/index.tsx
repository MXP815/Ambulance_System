import { View, Text, Button, Input, Textarea } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'
import './index.scss'

function Call() {
  const [form, setForm] = useState({
    patientName: '',
    patientPhone: '',
    illnessDesc: ''
  })

  const handleSubmit = () => {
    Taro.showModal({
      title: '确认呼叫',
      content: '是否确认发送急救请求？',
      success: (res) => {
        if (res.confirm) {
          Taro.showToast({ title: '呼叫成功', icon: 'success' })
          setTimeout(() => {
            Taro.switchTab({ url: '/pages/track/index' })
          }, 1500)
        }
      }
    })
  }

  return (
    <View className="call">
      <View className="form">
        <View className="form-item">
          <Text className="label">患者姓名</Text>
          <Input
            placeholder="请输入患者姓名"
            value={form.patientName}
            onInput={(e) => setForm({ ...form, patientName: e.detail.value })}
          />
        </View>
        
        <View className="form-item">
          <Text className="label">联系电话</Text>
          <Input
            placeholder="请输入联系电话"
            value={form.patientPhone}
            onInput={(e) => setForm({ ...form, patientPhone: e.detail.value })}
          />
        </View>
        
        <View className="form-item">
          <Text className="label">病情描述</Text>
          <Textarea
            placeholder="请描述患者症状和情况"
            value={form.illnessDesc}
            onInput={(e) => setForm({ ...form, illnessDesc: e.detail.value })}
          />
        </View>
        
        <Button type="primary" className="submit-btn" onClick={handleSubmit}>
          确认呼叫
        </Button>
      </View>
    </View>
  )
}

export default Call
