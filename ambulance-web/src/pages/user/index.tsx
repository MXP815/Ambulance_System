import { Table, Tag, Button, Space } from 'antd'

const columns = [
  { title: '用户名', dataIndex: 'username', key: 'username' },
  { title: '真实姓名', dataIndex: 'realName', key: 'realName' },
  { title: '手机号', dataIndex: 'phone', key: 'phone' },
  { title: '角色', dataIndex: 'role', key: 'role',
    render: (role: number) => {
      const labels = ['管理员', '调度员', '医生', '护士', '司机', '患者']
      return <Tag color="blue">{labels[role - 1]}</Tag>
    }
  },
  { title: '状态', dataIndex: 'status', key: 'status',
    render: (status: number) => (
      <Tag color={status === 1 ? 'green' : 'red'}>
        {status === 1 ? '启用' : '禁用'}
      </Tag>
    )
  },
  { title: '操作', key: 'action',
    render: () => (
      <Space size="middle">
        <Button type="link" size="small">编辑</Button>
        <Button type="link" size="small" danger>禁用</Button>
      </Space>
    )
  }
]

const data = [
  { id: 1, username: 'admin', realName: '管理员', phone: '13800138000', role: 1, status: 1 },
  { id: 2, username: 'dispatcher1', realName: '调度员1', phone: '13800138001', role: 2, status: 1 }
]

function UserList() {
  return (
    <div>
      <h2>用户管理</h2>
      <Table columns={columns} dataSource={data} rowKey="id" style={{ marginTop: 16 }} />
    </div>
  )
}

export default UserList
