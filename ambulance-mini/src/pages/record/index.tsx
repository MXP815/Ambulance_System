import { View, Text } from '@tarojs/components'
import './index.scss'

function Record() {
  const records = [
    { id: 1, date: '2024-01-15', status: '已完成', hospital: '北京协和医院' },
    { id: 2, date: '2024-01-10', status: '已完成', hospital: '北京同仁医院' }
  ]

  return (
    <View className="record">
      <View className="record-list">
        {records.map(item => (
          <View className="record-item" key={item.id}>
            <View className="record-header">
              <Text className="date">{item.date}</Text>
              <Text className="status">{item.status}</Text>
            </View>
            <View className="record-body">
              <Text className="hospital">{item.hospital}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  )
}

export default Record
