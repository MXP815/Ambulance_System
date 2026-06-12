import React from 'react'
import { View, Text } from '@tarojs/components'
import './record.css'

export default function Record() {
  const records = [
    {
      id: 1,
      date: '2024-06-12',
      dispatchNo: 'DD20240612001',
      patientName: '张三',
      illnessType: '心脏病',
      status: '已完成',
      hospital: '北京协和医院',
    },
    {
      id: 2,
      date: '2024-06-10',
      dispatchNo: 'DD20240610001',
      patientName: '李四',
      illnessType: '骨折',
      status: '已完成',
      hospital: '北京阜外医院',
    },
    {
      id: 3,
      date: '2024-06-08',
      dispatchNo: 'DD20240608001',
      patientName: '王五',
      illnessType: '晕厥',
      status: '已完成',
      hospital: '北京协和医院',
    },
  ]

  const getStatusClass = (status: string) => {
    if (status === '已完成') return 'status-success'
    if (status === '进行中') return 'status-pending'
    return ''
  }

  return (
    <View className="record-page">
      <View className="record-list">
        {records.map((record) => (
          <View key={record.id} className="record-card">
            <View className="record-header">
              <Text className="record-date">{record.date}</Text>
              <Text className={`record-status ${getStatusClass(record.status)}`}>
                {record.status}
              </Text>
            </View>
            <View className="record-info">
              <View className="info-row">
                <Text className="info-label">单号：</Text>
                <Text className="info-value">{record.dispatchNo}</Text>
              </View>
              <View className="info-row">
                <Text className="info-label">患者：</Text>
                <Text className="info-value">{record.patientName}</Text>
              </View>
              <View className="info-row">
                <Text className="info-label">病情：</Text>
                <Text className="info-value">{record.illnessType}</Text>
              </View>
              <View className="info-row">
                <Text className="info-label">医院：</Text>
                <Text className="info-value">{record.hospital}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  )
}
