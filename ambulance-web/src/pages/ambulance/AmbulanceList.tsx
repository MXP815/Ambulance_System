import { Table, Button, Card, Space, Input } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { useState } from 'react'

export default function AmbulanceList() {
  const [loading, setLoading] = useState(false)

  const columns = [
    { title: '车牌号', dataIndex: 'plateNo', key: 'plateNo' },
    { title: '车辆编号', dataIndex: 'vehicleNo', key: 'vehicleNo' },
    { title: '所属医院', dataIndex: 'hospitalName', key: 'hospitalName' },
    { title: '司机', dataIndex: 'driverName', key: 'driverName' },
    { title: '联系电话', dataIndex: 'driverPhone', key: 'driverPhone' },
    { title: '随车医生', dataIndex: 'doctorName', key: 'doctorName' },
    { title: '状态', dataIndex: 'status', key: 'status' },
    { title: '操作', key: 'action' },
  ]

  const dataSource = [
    { plateNo: '京A12345', vehicleNo: 'AMB001', hospitalName: '北京协和医院', driverName: '王师傅', driverPhone: '13800138001', doctorName: '李医生', status: '待命' },
    { plateNo: '京A12346', vehicleNo: 'AMB002', hospitalName: '北京协和医院', driverName: '张师傅', driverPhone: '13800138002', doctorName: '赵医生', status: '出车中' },
  ]

  return (
    <Card>
      <Space style={{ marginBottom: 16 }}>
        <Input.Search placeholder="搜索车牌号" style={{ width: 200 }} />
        <Button type="primary" icon={<PlusOutlined />}>添加车辆</Button>
      </Space>
      <Table columns={columns} dataSource={dataSource} rowKey="plateNo" loading={loading} />
    </Card>
  )
}
