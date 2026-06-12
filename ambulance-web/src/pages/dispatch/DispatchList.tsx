import { Table, Button, Card, Space, Input, Tag } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { useState } from 'react'

export default function DispatchList() {
  const [loading, setLoading] = useState(false)

  const columns = [
    { title: '调度单号', dataIndex: 'dispatchNo', key: 'dispatchNo' },
    { title: '患者姓名', dataIndex: 'patientName', key: 'patientName' },
    { title: '患者电话', dataIndex: 'patientPhone', key: 'patientPhone' },
    { title: '病情类型', dataIndex: 'illnessType', key: 'illnessType' },
    {
      title: '紧急程度',
      dataIndex: 'emergencyLevel',
      key: 'emergencyLevel',
      render: (level: number) => {
        const colors = { 1: 'green', 2: 'orange', 3: 'red' }
        const texts = { 1: '一般', 2: '紧急', 3: '危重' }
        return <Tag color={colors[level as keyof typeof colors]}>{texts[level as keyof typeof texts]}</Tag>
      },
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: number) => {
        const colors = { 0: 'default', 1: 'blue', 2: 'cyan', 3: 'purple', 4: 'green', 5: 'red' }
        const texts = { 0: '待确认', 1: '已派车', 2: '已到达', 3: '已入院', 4: '已完成', 5: '已取消' }
        return <Tag color={colors[status as keyof typeof colors]}>{texts[status as keyof typeof texts]}</Tag>
      },
    },
    { title: '派车时间', dataIndex: 'dispatchTime', key: 'dispatchTime' },
    { title: '操作', key: 'action' },
  ]

  const dataSource = [
    { dispatchNo: 'DD20240612001', patientName: '张三', patientPhone: '13800138000', illnessType: '心脏病', emergencyLevel: 3, status: 1, dispatchTime: '2024-06-12 10:30' },
    { dispatchNo: 'DD20240612002', patientName: '李四', patientPhone: '13800138001', illnessType: '骨折', emergencyLevel: 2, status: 2, dispatchTime: '2024-06-12 09:45' },
  ]

  return (
    <Card>
      <Space style={{ marginBottom: 16 }}>
        <Input.Search placeholder="搜索调度单号" style={{ width: 200 }} />
        <Button type="primary" icon={<PlusOutlined />}>新建调度</Button>
      </Space>
      <Table columns={columns} dataSource={dataSource} rowKey="dispatchNo" loading={loading} />
    </Card>
  )
}
