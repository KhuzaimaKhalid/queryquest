import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function BarChart() {
  const [chartData, setChartData] = useState({
    users: 0,
    roles: 0,
  });

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [userRes, roleRes] = await Promise.all([
          fetch(`${import.meta.env.VITE_API_URL}/api/user/getAllUsers`),
          fetch(`${import.meta.env.VITE_API_URL}/api/role/getAllRole`),
        ]);

        const userData = await userRes.json();
        const roleData = await roleRes.json();

        setChartData({
          users: userData.data?.length || 0,
          roles: roleData.data?.length || 0,
        });
      } catch (error) {
        console.log(error);
      }
    };

    fetchCounts();
  }, []);

  const options = (title) => ({
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: title },
    },
  });

  return (
    <div style={{ maxWidth: "600px" }}>
      <Bar
        options={options("Users & Roles")}
        data={{
          labels: ["Total Users", "Total Roles"],
          datasets: [
            {
              label: "Records",
              data: [chartData.users, chartData.roles],
              backgroundColor: [
                "rgba(54,162,235,0.5)",
                "rgba(153,102,255,0.5)",
              ],
              borderWidth: 1,
            },
          ],
        }}
      />
    </div>
  );
}