import { Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

export default function CategoryPieChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie data={data} dataKey="total" nameKey="_id" />
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  )
}
