import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
  AreaChart,
  Area,
  Legend,
} from "recharts";
import "bootstrap/dist/css/bootstrap.min.css";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AF19FF"];

const Stock = () => {
  const [animals, setAnimals] = useState([]);

  useEffect(() => {
    fetchAnimals();
  }, []);

  const fetchAnimals = async () => {
    try {
      const res = await axios.get("http://localhost:3000/animals");
      setAnimals(res.data);
    } catch (error) {
      console.error("Error fetching stock:", error);
    }
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4 text-primary fw-bold">🐾 Animal Stock Dashboard</h2>

      {/* Charts Section */}
      <div className="row mb-5">
        {/* Pie Chart */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm p-3 h-100">
            <h5 className="text-center text-success">Stock Distribution (Pie Chart)</h5>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={animals}
                  dataKey="stock"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  label
                >
                  {animals.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm p-3 h-100">
            <h5 className="text-center text-warning">Animal Stock (Bar Chart)</h5>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={animals}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="stock" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Line and Area Charts */}
      <div className="row mb-5">
        {/* Line Chart */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm p-3 h-100">
            <h5 className="text-center text-primary">Stock Tracking (Line Chart)</h5>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={animals}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="stock" stroke="#8884d8" activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Area Chart */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm p-3 h-100">
            <h5 className="text-center text-danger">Stock Flow (Area Chart)</h5>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={animals}>
                <defs>
                  <linearGradient id="colorStock" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#82ca9d" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" />
                <YAxis />
                <CartesianGrid strokeDasharray="3 3" />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="stock"
                  stroke="#82ca9d"
                  fillOpacity={1}
                  fill="url(#colorStock)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Existing Cards */}
      <div className="row">
        {animals.map((a) => (
          <div key={a.id} className="col-md-4 mb-4">
            <div className="card shadow-lg border-0 rounded-3 h-100">
              {a.img && (
                <img
                  src={a.img}
                  className="card-img-top"
                  alt={a.name}
                  style={{ height: "200px", objectFit: "cover" }}
                />
              )}
              <div className="card-body">
                <h5 className="card-title text-primary">{a.name}</h5>
                <p className="card-text">
                  <strong>Age:</strong> {a.age} <br />
                  <strong>Breed:</strong> {a.breed} <br />
                  <strong>Price:</strong> ₹{a.price} <br />
                  <strong>Stock:</strong> {a.stock}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stock;
