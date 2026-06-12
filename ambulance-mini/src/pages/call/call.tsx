import React, { useState } from 'react'
import { View, Text, Input, Button, Radio, Textarea } from '@tarojs/components'
import { useNavigate } from '@tarojs/runtime'
import Taro from '@tarojs/taro'
import './call.css'

export default function Call() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    patientName: '',
    patientPhone: '',
    patientAge: '',
    patientGender: '1',
    illnessType: '',
    illnessDesc: '',
    emergencyLevel: '1',
  })

  const illnessTypes = [
    { value: '心脏病', label: '心脏病' },
    { value: '脑卒中', label: '脑卒中' },
    { value: '骨折', label: '骨折' },
    { value: '车祸', label: '车祸' },
    { value: '其他', label: '其他' },
  ]

  const handleInput = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleSubmit = () => {
    if (!formData.patientName || !formData.patientPhone || !formData.illnessType) {
      Taro.showToast({ title: '请填写必填项', icon: 'none' })
      return
    }

    Taro.request({
      url: 'http://localhost:8080/api/dispatch/create',
      method: 'POST',
      data: formData,
      success: (res) => {
        if (res.data.code === 200) {
          Taro.showToast({ title: '呼叫成功', icon: 'success' })
          setTimeout(() => {
            navigate({ url: '/pages/track/track' })
          }, 1500)
        } else {
          Taro.showToast({ title: res.data.message || '呼叫失败', icon: 'none' })
        }
      },
      fail: () => {
        Taro.showToast({ title: '网络错误', icon: 'none' })
      },
    })
  }

  return (
    <View className="call-page">
      <View className="form-section">
        <Text className="section-title">患者信息</Text>
        <View className="form-item">
          <Text className="label required">患者姓名</Text>
          <Input
            className="input"
            placeholder="请输入患者姓名"
            value={formData.patientName}
            onInput={(e) => handleInput('patientName', e.detail.value)}
          />
        </View>
        <View className="form-item">
          <Text className="label required">联系电话</Text>
          <Input
            className="input"
            placeholder="请输入联系电话"
            type="phone"
            value={formData.patientPhone}
            onInput={(e) => handleInput('patientPhone', e.detail.value)}
          />
        </View>
        <View className="form-row">
          <View className="form-item">
            <Text className="label">年龄</Text>
            <Input
              className="input"
              placeholder="年龄"
              type="number"
              value={formData.patientAge}
              onInput={(e) => handleInput('patientAge', e.detail.value)}
            />
          </View>
          <View className="form-item">
            <Text className="label">性别</Text>
            <View className="radio-group">
              <Radio value="1" checked={formData.patientGender === '1'}>男</Radio>
              <Radio value="2" checked={formData.patientGender === '2'}>女</Radio>
            </View>
          </View>
        </View>
      </View>

      <View className="form-section">
        <Text className="section-title">病情信息</Text>
        <View className="form-item">
          <Text className="label required">病情类型</Text>
          <View className="tag-list">
            {illnessTypes.map((item) => (
              <View
                key={item.value}
                className={`tag ${formData.illnessType === item.value ? 'active' : ''}`}
                onClick={() => handleInput('illnessType', item.value)}
              >
                {item.label}
              </View>
            ))}
          </View>
        </View>
        <View className="form-item">
          <Text className="label">病情描述</Text>
          <Textarea
            className="textarea"
            placeholder="请详细描述患者症状"
            value={formData.illnessDesc}
            onInput={(e) => handleInput('illnessDesc', e.detail.value)}
          />
        </View>
      </View>

      <View className="form-section">
        <Text className="section-title">紧急程度</Text>
        <View className="emergency-options">
          <View
            className={`emergency-option ${formData.emergencyLevel === '1' ? 'active' : ''}`}
            onClick={() => handleInput('emergencyLevel', '1')}
          >
            <Text className="level-text">一般</Text>
          </View>
          <View
            className={`emergency-option urgent ${formData.emergencyLevel === '2' ? 'active' : ''}`}
            onClick={() => handleInput('emergencyLevel', '2')}
          >
            <Text className="level-text">紧急</Text>
          </View>
          <View
            className={`emergency-option critical ${formData.emergencyLevel === '3' ? 'active' : ''}`}
            onClick={() => handleInput('emergencyLevel', '3')}
          >
            <Text className="level-text">危重</Text>
          </View>
        </View>
      </View>

      <View className="submit-section">
        <Button className="submit-btn" onClick={handleSubmit}>
          确认呼叫
        </Button>
      </View>
    </View>
  )
}
