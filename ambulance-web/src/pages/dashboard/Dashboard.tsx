import { useState, useEffect } from 'react'
import { Row, Col, Card, Statistic, Table, Progress } from 'antd'
import {
  AmbulanceOutlined,
  ProjectOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons'
import ReactECharts from 'echarts-for-react'

export default function Dashboard() {
  const [loading, setLoading] = useState(false)

  const statisticsData = [
    { title: '今日调度', value: 128, icon: <ProjectOutlined />, color: '#1890ff' },
    { title: '待处理', value: 12, icon: <ClockCircleOutlined />, color: '#faad14' },
    { title: '已完成', value: 116, icon: <CheckCircleOutlined />, color: '#52c41a' },
    { title: '出车中', value: 8, icon: <AmbulanceOutlined />, color: '#f5222d' },
  ]

  const dispatchColumns = [
    { title: '调度单号', dataIndex: 'dispatchNo', key: 'dispatchNo' },
    { title: '患者姓名', dataIndex: 'patientName', key: 'patientName' },
    { title: '病情', dataIndex: 'illnessType', key: 'illnessType' },
    { title: '紧急程度', dataIndex: 'emergencyLevel', key: 'emergencyLevel' },
    { title: '状态', dataIndex: 'status', key: 'status' },
    { title: '时间', dataIndex: 'createTime', key: 'createTime' },
  ]

  const recentDispatches = [
    { dispatchNo: 'DD20240612001', patientName: '张三', illnessType: '心脏病', emergencyLevel: '危重', status: '已派车', createTime: '10:30' },
    { dispatchNo: 'DD20240612002', patientName: '李四', illnessType: '骨折', emergencyLevel: '紧急', status: '已完成', createTime: '09:45' },
    { dispatchNo: 'DD20240612003', patientName: '王五', illnessType: '晕厥', emergencyLevel: '一般', status: '已到达', createTime: '09:20' },
  ]

  const getChartOption = () => ({
    title: { text: '本周调度统计', left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['调度量', '完成量'], bottom: 0 },
    xAxis: {
      type: 'category',
      data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
    },
    yAxis: { type: 'value' },
    series: [
      {
        name: '调度量',
        type: 'line',
        data: [120, 132, 101, 134, 90, 230, 210],
        smooth: true,
        itemStyle: { color: '#1890ff' },
      },
      {
        name: '完成量',
        type: 'line',
        data: [115, 125, 95, 128, 85, 220, 200],
        smooth: true,
        itemStyle: { color: '#52c41a' },
      },
    ],
  })

  return (
    <div>
      <Row gutter={16} style={{ marginBottom: 16 }}>
        {statisticsData.map((item, index) => (
          <Col span={6} key={index}>
            <Card>
              <Statistic
                title={item.title}
                value={item.value}
                prefix={item.icon}
                valueStyle={{ color: item.color }}
              />
            </Card>
          </Col>
        ))}
      </Row>
      <Row gutter={16}>
        <Col span={16}>
          <Card title="调度统计">
            <ReactECharts option={getChartOption()} style={{ height: 300 }} />
          </Card>
        </Col>
        <Col span={8}>
          <Card title="车辆状态">
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span>待命车辆</span>
                <span>15/20</span>
              </div>
              <Progress percent={75} strokeColor="#52c41a" />
            </div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span>出车中</span>
                <span>5/20</span>
              </div>
              <Progress percent={25} strokeColor="#f5222d" />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span>维修中</span>
                <span>0/20</span>
              </div>
              <Progress percent={0} strokeColor="#faad14" />
            </div>
          </Card>
        </Col>
      </Row>
      <Row gutter={16} style={{ marginTop: 16 }}>
        <Col span={24}>
          <Card title="最近调度">
            <Table
              columns={dispatchColumns}
              dataSource={recentDispatches}
              rowKey="dispatchNo"
              pagination={false}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}
