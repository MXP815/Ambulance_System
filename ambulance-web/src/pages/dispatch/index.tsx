import { Table, Tag, Button, Space } from 'antd'

const columns = [
  { title: '调度单号', dataIndex: 'dispatchNo', key: 'dispatchNo' },
  { title: '患者姓名', dataIndex: 'patientName', key: 'patientName' },
  { title: '紧急程度', dataIndex: 'emergencyLevel', key: 'emergencyLevel',
    render: (level: number) => {
      const colors = ['green', 'orange', 'red']
      const labels = ['一般', '紧急', '危重']
      return <Tag color={colors[level - 1]}>{labels[level - 1]}</Tag>
    }
  },
  { title: '状态', dataIndex: 'status', key: 'status',
    render: (status: number) => {
      const labels = ['待确认', '已派车', '已到达', '已入院', '已完成', '已取消']
      const colors = ['default', 'processing', 'success', 'success', 'default', 'error']
      return <Tag color={colors[status]}>{labels[status]}</Tag>
    }
  },
  { title: '操作', key: 'action',
    render: () => (
      <Space size="middle">
        <Button type="link" size="small">详情</Button>
        <Button type="link" size="small">派车</Button>
      </Space>
    )
  }
]

const data = [
  { id: 1, dispatchNo: 'DD20240101001', patientName: '张三', emergencyLevel: 2, status: 0 },
  { id: 2, dispatchNo: 'DD20240101002', patientName: '李四', emergencyLevel: 3, status: 1 }
]

function DispatchList() {
  return (
    <div>
      <h2>调度管理</h2>
      <Table columns={columns} dataSource={data} rowKey="id" style={{ marginTop: 16 }} />
    </div>
  )
}

export default DispatchList
