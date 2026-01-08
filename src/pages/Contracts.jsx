import React, { useState, useEffect } from 'react';
import { FileText, Download, Printer, Search, CheckCircle, Clock } from 'lucide-react';
import API from '../api/axios';
import '../styles/management.css';

const Contracts = () => {
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    fetchContracts();
  }, []);

  const fetchContracts = async () => {
    try {
      const { data } = await API.get('/contracts');
      setContracts(data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching contracts:", err);
      setLoading(false);
    }
  };

  const handleDownloadPDF = (contractId) => {
    // Logic to trigger PDF generation from backend
    window.open(`http://localhost:5000/api/contracts/${contractId}/pdf`, '_blank');
  };

  return (
    <div className="management-container">
      <header className="management-header">
        <div className="header-text">
          <h1>Rental Contracts</h1>
          <p>Generate and manage legal agreements for active rentals.</p>
        </div>
      </header>

      <div className="table-controls">
        <div className="search-bar">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Search by Contract ID or Client Name..." 
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
      </div>

      <div className="table-wrapper">
        <table className="management-table">
          <thead>
            <tr>
              <th>Contract ID</th>
              <th>Client</th>
              <th>Vehicle</th>
              <th>Date Signed</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="6" className="text-center">Loading agreements...</td></tr>
            ) : contracts.map(contract => (
              <tr key={contract._id}>
                <td><span className="contract-id">#CON-{contract._id.slice(-6).toUpperCase()}</span></td>
                <td>
                  <strong>{contract.user?.firstName} {contract.user?.lastName}</strong>
                </td>
                <td>{contract.car?.brand} {contract.car?.model}</td>
                <td>{new Date(contract.createdAt).toLocaleDateString()}</td>
                <td>
                  <span className={`status-pill ${contract.signed ? 'signed' : 'pending'}`}>
                    {contract.signed ? <CheckCircle size={14}/> : <Clock size={14}/>}
                    {contract.signed ? 'Signed' : 'Waiting'}
                  </span>
                </td>
                <td className="actions-cell">
                  <button 
                    className="action-link download" 
                    onClick={() => handleDownloadPDF(contract._id)}
                  >
                    <Download size={18} /> PDF
                  </button>
                  <button className="action-link print">
                    <Printer size={18} />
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

export default Contracts;