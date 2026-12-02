"use client";
import { TDashboardData } from "@/src/types";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Rectangle,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const DashboardPostUserChart = ({
  records: chartData,
}: {
  records: TDashboardData[];
}) => {
  return (
    <div>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar
            dataKey="newUsers"
            fill="#3A8E55"
            radius={[6, 6, 0, 0]}
            name="New Users"
            cursor={"pointer"}
            activeBar={<Rectangle stroke="#1E4A2F" />}
          />
          <Bar
            dataKey="newPosts"
            fill="#34B98B"
            radius={[6, 6, 0, 0]}
            name="New Posts"
            cursor={"pointer"}
            activeBar={<Rectangle stroke="#126F53" />}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DashboardPostUserChart;
