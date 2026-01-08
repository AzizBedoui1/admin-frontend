import React from 'react';
import { TrendingUp, Car, Calendar, DollarSign } from 'lucide-react';
import '../../styles/Dashboard.css';

const Dashboard = () => {

  return (
    <div className="dashboard-page">
      <h1 className="dashboard-title">Admin Dashboard</h1>
      <div className="dashboard-cards">
        <div className="dashboard-card">
          <div className="card-icon">
            <TrendingUp size={32} />
          </div>
          <div className="card-info">
            <h2>Total Sales</h2>
            <p>$120,000</p>
          </div>
        </div>
        <div className="dashboard-card">
          <div className="card-icon">
            <Car size={32} />
          </div>
          <div className="card-info">
            <h2>Cars Rented</h2>
            <p>350</p>
          </div>
        </div>
        <div className="dashboard-card">
          <div className="card-icon">
            <Calendar size={32} />
          </div>
          <div className="card-info">
            <h2>Bookings This Month</h2>
            <p>75</p>
          </div>
        </div>
        <div className="dashboard-card">
          <div className="card-icon">
            <DollarSign size={32} />
          </div>
          <div className="card-info">
            <h2>Revenue This Month</h2>
            <p>$25,000</p>
          </div>
        </div>
      </div>
    </div>
    
  );
};

export default Dashboard;