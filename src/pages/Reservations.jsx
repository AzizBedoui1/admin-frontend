import React, { useState, useEffect } from 'react';
import { Check, X, Eye, Clock, Calendar, User } from 'lucide-react';
import API from '../api/axios';
import '../styles/management.css'; 

const Reservations = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const { data } = await API.get('/reservations');
      setBookings(data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching reservations:", err);
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await API.patch(`/reservations/${id}`, { status });
      // Update local state to reflect change
      setBookings(bookings.map(b => b._id === id ? { ...b, status } : b));
    } catch (err) {
      alert("Failed to update status.");
    }
  };

  return (
    <div className="management-container">
      <header className="management-header">
        <div className="header-text">
          <h1>Reservations</h1>
          <p>Track and manage customer booking requests.</p>
        </div>
      </header>

      <div className="table-wrapper">
        <table className="management-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Vehicle</th>
              <th>Period</th>
              <th>Total Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="6" className="text-center">Loading reservations...</td></tr>
            ) : bookings.map(booking => (
              <tr key={booking._id}>
                {/* Customer Info */}
                <td>
                  <div className="user-cell">
                    <User size={16} />
                    <strong>{booking.user?.firstName} {booking.user?.lastName}</strong>
                  </div>
                </td>

                {/* Car Info */}
                <td>
                  <strong>{booking.car?.brand} {booking.car?.model}</strong>
                  <br />
                  <small className="plate-code">{booking.car?.plate}</small>
                </td>

                {/* Dates */}
                <td>
                  <div className="date-cell">
                    <Calendar size={14} />
                    <span>{new Date(booking.startDate).toLocaleDateString()}</span>
                    <span>→</span>
                    <span>{new Date(booking.endDate).toLocaleDateString()}</span>
                  </div>
                </td>

                {/* Price */}
                <td>
                  <strong className="price-text">{booking.price} DT</strong>
                </td>

                {/* Status Badge */}
                <td>
                  <span className={`badge badge-${booking.status}`}>
                    {booking.status.toUpperCase()}
                  </span>
                </td>

                {/* Quick Actions */}
                <td className="actions-cell">
                  {booking.status === 'pending' && (
                    <>
                      <button 
                        className="icon-btn success" 
                        onClick={() => updateStatus(booking._id, 'confirmed')}
                        title="Approve"
                      >
                        <Check size={18} />
                      </button>
                      <button 
                        className="icon-btn danger" 
                        onClick={() => updateStatus(booking._id, 'cancelled')}
                        title="Reject"
                      >
                        <X size={18} />
                      </button>
                    </>
                  )}
                  <button className="icon-btn info" title="View Details">
                    <Eye size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reservations;