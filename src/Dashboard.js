import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./dashboard.css";
import ReactECharts from "echarts-for-react";
import { useEffect, useState } from "react";
import logo from "./logo.jpeg"; 
import logo1 from "./Capture.png";


function PowerChart() {
 const barData = [1100, 1020, 980, 940, 1074, 250];

  const chartOption = {
    grid: {
      left: 60,
      right: 20,
      top: 20,
      bottom: 60,
    },
    xAxis: {
      type: "category",
      data: ["1", "2", "3", "4", "5", "6"],
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: "#2e2d2dff", fontSize: 12 },
    },
    yAxis: {
      type: "value",
      min: 0,
      max: 1200,
      interval: 200,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        formatter: "{value}.0kWh",
        color: "#2e2d2dff",
        fontSize: 12,
      },
      splitLine: {
        lineStyle: { color: "#f1f1f1" },
      },
    },
    series: [
      {
        type: "bar",
        barWidth: 22,
        data: barData.map((v, i) => ({
          value: v,
          itemStyle: {
            color: i === 4 ? "#6fdc73" : "#7be37f",
            borderRadius: [6, 6, 0, 0],
          },
          
        })),
      },
    ],
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "shadow" },
    },
  };

  return (
    <ReactECharts
      option={chartOption}
      style={{ height: "260px", width: "100%" }}
    />
  );
}

const WEATHER_API_KEY = "c0643e989c7c30fb07b265011d6979f4";
const CITY = "Aurangabad";
const STATE = "Maharashtra";
const COUNTRY = "IN";


export default function Dashboard() {

  

const [weather, setWeather] = useState(null);

useEffect(() => {
  const fetchWeather = async () => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${CITY},${STATE},${COUNTRY}&units=metric&appid=${WEATHER_API_KEY}`
      );

      const data = await res.json();

      setWeather({
        temp: Math.round(data.main.temp),
        condition: data.weather[0].main,
       wind: Math.round(data.wind.speed * 3.6), // m/s → km/h

        sunrise: new Date(data.sys.sunrise * 1000),
        sunset: new Date(data.sys.sunset * 1000),
      });
    } catch (error) {
      console.error("Weather API error:", error);
    }
  };

  fetchWeather();
}, []);


const formatTime = (date) =>
  date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });

    
  return (
    <div className="pb-2">

      {/* HEADER */}
<div className="dashboard-header dashboard-header-grid">

  {/* LEFT – LOGO */}
  <div className="header-left">
      <img
    src={logo1}          // first logo import
    alt="Logo 1"
    className="header-logo"
  />
    <img
      src={logo}
      alt="Logo"
      className="header-logo1"
    />
     <span className="company-name">SmartTech</span>
  </div>

  {/* CENTER – TITLE & STATUS */}
  <div className="header-center">
    <span className="dashboard-title-text">Dashboard</span>
    <span className="system-badge healthy">
      ● System Healthy
    </span>
  </div>

  {/* RIGHT – ACTION */}
  <div className="header-right">
    <i className="bi bi-plus"></i>
  </div>

</div>


      {/* MAIN */}
      <div className="container dashboard-layout ">

        {/* ENERGY CIRCLE */}
{/* ENERGY SUMMARY CARD */}
{/* ENERGY + PLANT WRAPPER */}
<div className="energy-plant-row">

  {/* LEFT CARD – ENERGY */}
<div className="energy-card">
  <div className="energy-summary">

    <div className="row align-items-center">

      {/* LEFT – ENERGY CIRCLE */}
      <div className="col-5 d-flex justify-content-center">
        <div className="energy-circle text-center">
          <span>Today</span>
          <h1>7.0</h1>
          <span>kWh</span>
        </div>
      </div>

      {/* RIGHT – MONTH & TOTAL */}
<div className="col-7">

  <div className="row g-1">

    {/* MONTH */}
    <div className="col-6">
      <div className="info-box text-center h-100 d-flex flex-column justify-content-center">
        <div className="icon-circle icon-green me-3">
          <i className="bi bi-calendar2"></i>
        </div>
        <div>
          <small>Month</small>
          <div><b>12.4 kWh</b></div>
        </div>
      </div>
    </div>

    {/* TOTAL */}
    <div className="col-6">
     <div className="info-box text-center h-100 d-flex flex-column justify-content-center">
        <div className="icon-circle icon-green me-3">
          <i className="bi bi-bar-chart"></i>
        </div>
        <div>
          <small>Total</small>
          <div><b>1451.1 kWh</b></div>
        </div>
      </div>
    </div>

  </div>

</div>

    </div>

    {/* CURRENT POWER */}
    <div className="text-center mt-4 current-power">
      <span className="icon-circle icon-blue me-2">
        <i className="bi bi-activity"></i>
      </span>
      Current Power: <b>2.6kW</b>
    </div>

  </div>
</div>


  {/* RIGHT CARD – PLANT SUMMARY */}
  <div className="plant-card">

    {/* TOP SECTION */}
    <div className="plant-top">
      <div className="row text-center">
        <div className="col-4">
          <div className="summary-icon blue">
            <i className="bi bi-sliders"></i>
          </div>
          <div className="summary-value blue">430kWp</div>
          <div className="summary-label">PV capacity</div>
        </div>

        <div className="col-4">
          <div className="summary-icon green">
            <i className="bi bi-house-fill"></i>
          </div>
          <div className="summary-value green">3</div>
          <div className="summary-label">Number of power stations</div>
        </div>

        <div className="col-4">
          <div className="summary-icon orange">
            <i className="bi bi-exclamation-triangle-fill"></i>
          </div>
          <div className="summary-value orange">0</div>
          <div className="summary-label">Alarm</div>
        </div>
      </div>
    </div>

    {/* DIVIDER */}
    <div className="plant-divider"></div>

    {/* BOTTOM SECTION */}
    <div className="plant-bottom">
      <div className="row text-center">
        <div className="col-4">
          <div className="status-icon green">
            <i className="bi bi-lightning-charge-fill"></i>
          </div>
          <div className="status-label">Online device</div>
          <div className="status-value">4</div>
        </div>

        <div className="col-4">
          <div className="status-icon grey">
            <i className="bi bi-lightning-charge-fill"></i>
          </div>
          <div className="status-label">Offline device</div>
          <div className="status-value">0</div>
        </div>

        <div className="col-4">
          <div className="status-icon orange">
            <i className="bi bi-lightning-charge-fill"></i>
          </div>
          <div className="status-label">Malfunctioning device</div>
          <div className="status-value">0</div>
        </div>
      </div>
    </div>

  </div>
</div>


        {/* POWER ENERGY BAR */}
      {/* ===================== POWER / ENERGY CHART ===================== */}
{/* ================= SECOND ROW ================= */}
<div className="row mt-2 g-3">

  {/* LEFT – POWER CHART */}
  <div className="col-12 col-lg-7">
    <div className="power-chart-section h-100">

      {/* HEADER */}
   {/* HEADER */}
<div className="chart-header d-flex justify-content-between align-items-center mb-3">
  <div className="chart-tabs">
    <span className="active">Power | Energy</span>
  </div>

  <div className="chart-tabs secondary">
    <span>Power comparison</span>
  </div>
</div>

{/* FILTERS */}



      {/* FILTERS */}
      <div className="filterr mb-4 d-flex justify-content-between align-items-center">
        <div className="filter-buttons">
          <button className="active">Day</button>
          <button>Month</button>
          <button>Year</button>
        </div>

        <select className="chart-select">
          <option>2026-01</option>
        </select>
      </div>

      {/* CHART */}
      <PowerChart />
    </div>
  </div>

  {/* RIGHT – CO2 + WEATHER */}
  <div className="col-12 col-lg-5 d-flex flex-column gap-3">

    {/* CO2 CARD */}
    <div className="co2-card text-center">
      <div className="row">
        <div className="col-4">
          <i className="bi bi-cloud icon-blue "></i>
          <div><b>79232kg</b></div>
          <small>CO₂ reduced</small>
        </div>
        <div className="col-4">
          <i className="bi bi-truck icon-green "></i>
          <div><b>35366kg</b></div>
          <small>Coal saved</small>
        </div>
        <div className="col-4">
          <i className="bi bi-tree icon-green "></i>
          <div><b>4863</b></div>
          <small>Trees saved</small>
        </div>
      </div>
    </div>

    {/* WEATHER CARD */}
<div className="weather-card h-100">

  <div className="weather-left">
    <i className="bi bi-sun-fill weather-icon"></i>

    <div>
      <div className="weather-location">Aurangabad, Maharashtra</div>

      <div className="weather-temp">
        {weather ? `${weather.condition}, ${weather.temp}°C` : "Loading..."}
      </div>

      <div className="weather-meta">
        {weather ? `Wind: ${weather.wind} km/h` : ""}
      </div>
    </div>
  </div>

  <div className="weather-right">
    {weather && (
      <>
        <div className="sun-time">
          <span>🌅 {formatTime(weather.sunrise)}</span>
          <span className="sun-arc">········</span>
          <span>🌇 {formatTime(weather.sunset)}</span>
        </div>

        <div className="sun-length">
          Length of sunshine:{" "}
          <b>
            {Math.round(
              (weather.sunset - weather.sunrise) / (1000 * 60 * 60)
            )}
            h
          </b>
        </div>
      </>
    )}
  </div>

</div>


  </div>
</div>



      </div>

      {/* BOTTOM NAV */}
      {/* <div className="bottom-nav d-flex justify-content-around py-2 ">
        <div className="text-primary text-center">
          <i className="bi bi-grid"></i>
          <div>Dashboard</div>
        </div>
        <div className="text-muted text-center">
          <i className="bi bi-lightning"></i>
          <div>Plant</div>
        </div>
        <div className="text-muted text-center">
          <i className="bi bi-tools"></i>
          <div>Service</div>
        </div>
        <div className="text-muted text-center">
          <i className="bi bi-person"></i>
          <div>Me</div>
        </div>
      </div> */}

    </div>
  );
}
