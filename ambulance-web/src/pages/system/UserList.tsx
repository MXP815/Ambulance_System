import { Table, Button, Card, Space, Input, Tag } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { useState } from 'react'

export default function UserList() {
  const [loading, setLoading] = useState(false)

  const columns = [
    { title: '用户名', dataIndex: 'username', key: 'username' },
    { title: '真实姓名', dataIndex: 'realName', key: 'realName' },
    { title: '手机号', dataIndex: 'phone', key: 'phone' },
    {
      title: '角色',
      dataIndex: 'role',
      key: 'role',
      render: (role: number) => {
        const roleMap: Record<number, { text: string; color: string }> = {
          1: { text: '超级管理员', color: 'red' },
          2: { text: '医院管理员', color: 'orange' },
          3: { text: '调度员', color: 'blue' },
          4: { text: '医生', color: 'green' },
          5: { text: '护士', color: 'cyan' },
          6: { text: '患者', color: 'default' },
        }
        const { text, color } = roleMap[role] || { text: '未知', color: 'default' }
        return <Tag color={color}>{text}</Tag>
      },
    },
    { title: '所属医院', dataIndex: 'hospitalName', key: 'hospitalName' },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: number) => <Tag color={status === 1 ? 'green' : 'red'}>{status === 1 ? '启用' : '禁用'}</Tag>,
    },
    { title: '操作', key: 'action' },
  ]

  const dataSource = [
    { username: 'admin', realName: '管理员', phone: '13800138000', role: 1, hospitalName: '-', status: 1 },
    { username: 'dispatcher1', realName: '张调度', phone: '13800138001', role: 3, hospitalName: '北京协和医院', status: 1 },
  ]

  return (
    <Card>
      <Space style={{ marginBottom: 16 }}>
        <Input.Search placeholder="搜索用户名" style={{ width: 200 }} />
        <Button type="primary" icon={<PlusOutlined />}>添加用户</Button>
      </Space>
      <Table columns={columns} dataSource={dataSource} rowKey="username" loading={loading} />
    </Card>
  )
}
