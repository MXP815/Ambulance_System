import { Table, Button, Card, Space, Input } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { useState } from 'react'

export default function HospitalList() {
  const [loading, setLoading] = useState(false)

  const columns = [
    { title: '医院名称', dataIndex: 'name', key: 'name' },
    { title: '医院等级', dataIndex: 'level', key: 'level' },
    { title: '省份', dataIndex: 'province', key: 'province' },
    { title: '城市', dataIndex: 'city', key: 'city' },
    { title: '联系电话', dataIndex: 'phone', key: 'phone' },
    { title: '状态', dataIndex: 'status', key: 'status' },
    { title: '操作', key: 'action' },
  ]

  const dataSource = [
    { name: '北京协和医院', level: '三甲', province: '北京市', city: '北京市', phone: '010-12345678', status: '启用' },
    { name: '北京阜外医院', level: '三甲', province: '北京市', city: '北京市', phone: '010-23456789', status: '启用' },
  ]

  return (
    <Card>
      <Space style={{ marginBottom: 16 }}>
        <Input.Search placeholder="搜索医院名称" style={{ width: 200 }} />
        <Button type="primary" icon={<PlusOutlined />}>添加医院</Button>
      </Space>
      <Table columns={columns} dataSource={dataSource} rowKey="name" loading={loading} />
    </Card>
  )
}
