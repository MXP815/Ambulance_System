import { Table, Tag, Button, Space } from 'antd'

const columns = [
  { title: '医院名称', dataIndex: 'name', key: 'name' },
  { title: '等级', dataIndex: 'level', key: 'level' },
  { title: '城市', dataIndex: 'city', key: 'city' },
  { title: '地址', dataIndex: 'address', key: 'address' },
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
        <Button type="link" size="small">详情</Button>
        <Button type="link" size="small">编辑</Button>
      </Space>
    )
  }
]

const data = [
  { id: 1, name: '北京协和医院', level: '三甲', city: '北京', address: '东城区帅府园1号', status: 1 },
  { id: 2, name: '北京同仁医院', level: '三甲', city: '北京', address: '东城区东交民巷1号', status: 1 }
]

function HospitalList() {
  return (
    <div>
      <h2>医院管理</h2>
      <Table columns={columns} dataSource={data} rowKey="id" style={{ marginTop: 16 }} />
    </div>
  )
}

export default HospitalList
