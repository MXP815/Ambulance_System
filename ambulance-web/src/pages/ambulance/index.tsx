import { Table, Tag, Button, Space } from 'antd'

const columns = [
  { title: '车牌号', dataIndex: 'plateNo', key: 'plateNo' },
  { title: '车辆编号', dataIndex: 'vehicleNo', key: 'vehicleNo' },
  { title: '司机', dataIndex: 'driverName', key: 'driverName' },
  { title: '状态', dataIndex: 'status', key: 'status',
    render: (status: number) => {
      const labels = ['维修中', '待命', '出车中', '已到达']
      const colors = ['red', 'green', 'blue', 'orange']
      return <Tag color={colors[status]}>{labels[status]}</Tag>
    }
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
  { id: 1, plateNo: '京A12345', vehicleNo: 'AMB001', driverName: '王师傅', status: 1 },
  { id: 2, plateNo: '京A12346', vehicleNo: 'AMB002', driverName: '李师傅', status: 2 }
]

function AmbulanceList() {
  return (
    <div>
      <h2>车辆管理</h2>
      <Table columns={columns} dataSource={data} rowKey="id" style={{ marginTop: 16 }} />
    </div>
  )
}

export default AmbulanceList
