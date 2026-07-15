import React, { useState } from 'react';
import { 
  Users, 
  IndianRupee, 
  CheckCircle, 
  Clock, 
  MessageSquare, 
  Mail, 
  Download, 
  Search, 
  Copy, 
  Check, 
  RotateCcw, 
  Eye, 
  Trash2
} from 'lucide-react';
import { Registration } from '../types';

interface AdminDashboardProps {
  registrations: Registration[];
  onUpdateStatus: (id: string, updates: Partial<Registration>) => void;
  onDeleteRegistration: (id: string) => void;
  onResetData: () => void;
}

export default function AdminDashboard({ 
  registrations, 
  onUpdateStatus, 
  onDeleteRegistration,
  onResetData
}: AdminDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Confirmed' | 'Pending'>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<Registration | null>(null);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  // Filter registrations
  const filteredRegistrations = registrations.filter(reg => {
    const matchesSearch = 
      reg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reg.whatsapp.includes(searchTerm) ||
      reg.city.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = 
      statusFilter === 'All' ? true : reg.paymentStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Calculate metrics
  const totalRegistrations = registrations.length;
  const totalRevenue = registrations
    .filter(r => r.paymentStatus === 'Confirmed')
    .reduce((sum, r) => sum + r.amount, 0);
  const successfulPayments = registrations.filter(r => r.paymentStatus === 'Confirmed').length;
  const pendingPayments = registrations.filter(r => r.paymentStatus === 'Pending').length;
  const whatsappClicks = registrations.filter(r => r.whatsappJoined).length;
  const emailDelivered = registrations.filter(r => r.emailStatus === 'Sent').length;
  const emailDeliveryRate = totalRegistrations > 0 
    ? Math.round((emailDelivered / totalRegistrations) * 100) 
    : 100;

  const handleCopyLink = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
    showFeedback('WhatsApp link copied!');
  };

  const showFeedback = (msg: string) => {
    setActionFeedback(msg);
    setTimeout(() => setActionFeedback(null), 3000);
  };

  const exportToCSV = () => {
    const headers = ['Name', 'Email', 'WhatsApp', 'City', 'Course', 'Amount', 'Payment Status', 'Registration Date', 'Email Status', 'WhatsApp Joined', 'Payment Reference'];
    const rows = filteredRegistrations.map(r => [
      r.name,
      r.email,
      r.whatsapp,
      r.city,
      r.courseName,
      r.amount,
      r.paymentStatus,
      r.registrationDate,
      r.emailStatus,
      r.whatsappJoined ? 'Yes' : 'No',
      r.paymentReference
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.map(val => `"${val}"`).join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `registrations_export_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showFeedback('CSV file exported successfully!');
  };

  const handleResendEmail = (id: string) => {
    onUpdateStatus(id, { emailStatus: 'Sent' });
    showFeedback('Confirmation email resent!');
  };

  const handleMarkAsPaid = (id: string) => {
    onUpdateStatus(id, { paymentStatus: 'Confirmed' });
    showFeedback('Payment marked as Confirmed!');
  };

  return (
    <div className="bg-[#FBFBF9] min-h-screen p-4 sm:p-6 lg:p-8 font-sans">
      {/* Toast Feedback */}
      {actionFeedback && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1A1A1A] text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 border border-[#E6DFD3] text-sm animate-fade-in">
          <CheckCircle className="w-5 h-5 text-emerald-400" />
          <span>{actionFeedback}</span>
        </div>
      )}

      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#1A1A1A] bg-[#F5F2EB] px-2.5 py-1 rounded-full border border-[#E6DFD3]">
              ADMIN CONTROL PANEL
            </span>
            <h1 style={{ fontFamily: 'Georgia, serif' }} className="text-3xl font-serif text-theme-dark mt-2 leading-tight">Registration Dashboard</h1>
            <p className="text-gray-500 text-sm">Monitor course enrollments, payments, and student communication stats.</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onResetData}
              className="px-4 py-2 text-sm text-gray-700 bg-white border border-[#E6DFD3] rounded-xl hover:bg-[#F5F2EB] active:bg-[#E6DFD3] transition flex items-center gap-2 cursor-pointer shadow-xs font-medium"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Demo Data
            </button>
            <button
              onClick={exportToCSV}
              disabled={filteredRegistrations.length === 0}
              className="px-4 py-2 text-sm text-white bg-[#1A1A1A] hover:bg-black active:bg-neutral-850 rounded-xl transition flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-md font-medium"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
        <div className="bg-white p-4 rounded-2xl border border-[#E6DFD3] shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">Total Enrolled</span>
            <div className="p-2 bg-indigo-50 rounded-xl text-indigo-600">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-theme-dark">{totalRegistrations}</h3>
            <span className="text-gray-400 text-[10px] block mt-0.5">All time signups</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E6DFD3] shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">Total Revenue</span>
            <div className="p-2 bg-emerald-50 rounded-xl text-emerald-600">
              <IndianRupee className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-theme-dark">₹{totalRevenue.toLocaleString('en-IN')}</h3>
            <span className="text-emerald-600 text-[10px] font-medium block mt-0.5">From {successfulPayments} orders</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E6DFD3] shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">Paid</span>
            <div className="p-2 bg-emerald-50 rounded-xl text-emerald-600">
              <CheckCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-theme-dark">{successfulPayments}</h3>
            <span className="text-gray-400 text-[10px] block mt-0.5">Successful checkouts</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E6DFD3] shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">Pending</span>
            <div className="p-2 bg-amber-50 rounded-xl text-amber-600">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-theme-dark">{pendingPayments}</h3>
            <span className="text-gray-400 text-[10px] block mt-0.5">Awaiting verification</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E6DFD3] shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">WhatsApp Joins</span>
            <div className="p-2 bg-green-50 rounded-xl text-green-600">
              <MessageSquare className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-theme-dark">{whatsappClicks}</h3>
            <span className="text-gray-400 text-[10px] block mt-0.5 font-mono">
              {totalRegistrations > 0 ? Math.round((whatsappClicks / totalRegistrations) * 100) : 0}% join rate
            </span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E6DFD3] shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">Email Deliver</span>
            <div className="p-2 bg-blue-50 rounded-xl text-blue-600">
              <Mail className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-theme-dark">{emailDeliveryRate}%</h3>
            <span className="text-gray-400 text-[10px] block mt-0.5">{emailDelivered} of {totalRegistrations} sent</span>
          </div>
        </div>
      </div>

      {/* Main Table and Filter Section */}
      <div className="max-w-7xl mx-auto bg-white rounded-2xl border border-[#E6DFD3] shadow-sm overflow-hidden">
        {/* Controls Panel */}
        <div className="p-4 border-b border-[#E6DFD3] bg-[#F5F2EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-[#E6DFD3]/40 rounded-xl w-fit">
            <button
              onClick={() => setStatusFilter('All')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition ${
                statusFilter === 'All' 
                  ? 'bg-white text-theme-dark shadow-xs' 
                  : 'text-gray-500 hover:text-theme-dark'
              }`}
            >
              All Students ({registrations.length})
            </button>
            <button
              onClick={() => setStatusFilter('Confirmed')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition ${
                statusFilter === 'Confirmed' 
                  ? 'bg-white text-emerald-700 shadow-xs' 
                  : 'text-gray-500 hover:text-emerald-700'
              }`}
            >
              Confirmed ({successfulPayments})
            </button>
            <button
              onClick={() => setStatusFilter('Pending')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition ${
                statusFilter === 'Pending' 
                  ? 'bg-white text-amber-700 shadow-xs' 
                  : 'text-gray-500 hover:text-amber-700'
              }`}
            >
              Pending ({pendingPayments})
            </button>
          </div>

          {/* Search Box */}
          <div className="relative max-w-sm w-full">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name, email, phone, city..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-[#E6DFD3] rounded-xl pl-9 pr-4 py-1.5 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition placeholder:text-gray-400"
            />
          </div>
        </div>

        {/* Table View */}
        <div className="overflow-x-auto">
          {filteredRegistrations.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-12 h-12 bg-theme-cream rounded-full flex items-center justify-center mx-auto mb-3 border border-[#E6DFD3]">
                <Search className="w-6 h-6 text-gray-400" />
              </div>
              <h3 className="text-sm font-semibold text-theme-dark">No registrations found</h3>
              <p className="text-xs text-gray-400 mt-1">Try adjusting your filters or searching for another term.</p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F5F2EB]/55 border-b border-[#E6DFD3] text-gray-500 uppercase tracking-wider text-[10px] font-semibold">
                  <th className="px-6 py-4">Student Details</th>
                  <th className="px-6 py-4">City</th>
                  <th className="px-6 py-4">Course & Value</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Email / WhatsApp</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6DFD3] text-sm">
                {filteredRegistrations.map((reg) => (
                  <tr key={reg.id} className="hover:bg-[#F5F2EB]/20 transition">
                    {/* Student Info */}
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-semibold text-theme-dark">{reg.name}</div>
                        <div className="text-xs text-gray-400 mt-0.5 font-mono">{reg.email}</div>
                        <div className="text-xs text-gray-500 mt-0.5 font-mono">{reg.whatsapp}</div>
                      </div>
                    </td>

                    {/* City */}
                    <td className="px-6 py-4">
                      <span className="text-gray-600 font-medium">{reg.city}</span>
                    </td>

                    {/* Course details */}
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-xs font-medium text-gray-700 max-w-[180px] truncate">{reg.courseName}</div>
                        <div className="text-xs font-mono font-semibold text-indigo-600 mt-0.5">₹{reg.amount}</div>
                      </div>
                    </td>

                    {/* Payment status */}
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                        reg.paymentStatus === 'Confirmed'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                          : 'bg-amber-50 text-amber-700 border border-amber-100'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${reg.paymentStatus === 'Confirmed' ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
                        {reg.paymentStatus}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="px-6 py-4 text-xs text-gray-500 font-mono">
                      {reg.registrationDate}
                    </td>

                    {/* Channels status */}
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1 text-xs">
                          <span className="text-gray-400">Email:</span>
                          <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium ${
                            reg.emailStatus === 'Sent' 
                              ? 'bg-blue-50 text-blue-600' 
                              : reg.emailStatus === 'Failed'
                              ? 'bg-red-50 text-red-600'
                              : 'bg-slate-100 text-slate-600'
                          }`}>
                            {reg.emailStatus}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-xs">
                          <span className="text-gray-400">WA:</span>
                          <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium ${
                            reg.whatsappJoined 
                              ? 'bg-green-50 text-green-700 font-semibold' 
                              : 'bg-slate-100 text-slate-500'
                          }`}>
                            {reg.whatsappJoined ? 'Joined Group' : 'Pending Join'}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Action buttons */}
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {reg.paymentStatus === 'Pending' && (
                          <button
                            onClick={() => handleMarkAsPaid(reg.id)}
                            title="Mark as paid"
                            className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => handleResendEmail(reg.id)}
                          title="Resend email confirmation"
                          className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                        >
                          <RotateCcw className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleCopyLink(`https://chat.whatsapp.com/mock-group-join?user=${reg.id}`, reg.id)}
                          title="Copy WhatsApp custom invitation"
                          className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition relative"
                        >
                          {copiedId === reg.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </button>
                        <button
                          onClick={() => setSelectedStudent(reg)}
                          title="View complete record detail"
                          className="p-1.5 text-gray-500 hover:bg-[#F5F2EB] rounded-lg transition"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if(confirm(`Are you sure you want to delete ${reg.name}?`)) {
                              onDeleteRegistration(reg.id);
                              showFeedback('Record deleted.');
                            }
                          }}
                          title="Delete registration"
                          className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-theme-dark/80 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#E6DFD3] animate-fade-in">
            <div className="p-6 border-b border-[#E6DFD3] bg-[#F5F2EB] flex items-center justify-between">
              <h3 style={{ fontFamily: 'Georgia, serif' }} className="text-lg font-serif text-theme-dark">Registration Detail</h3>
              <button 
                onClick={() => setSelectedStudent(null)}
                className="text-gray-400 hover:text-theme-dark transition text-2xl font-light"
              >
                &times;
              </button>
            </div>
            <div className="p-6 space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-gray-400 text-[10px] font-bold block uppercase tracking-wider">FULL NAME</span>
                  <span className="text-theme-dark font-medium">{selectedStudent.name}</span>
                </div>
                <div>
                  <span className="text-gray-400 text-[10px] font-bold block uppercase tracking-wider">CITY</span>
                  <span className="text-theme-dark font-medium">{selectedStudent.city}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-gray-400 text-[10px] font-bold block uppercase tracking-wider">EMAIL ADDRESS</span>
                  <span className="text-theme-dark font-mono text-xs">{selectedStudent.email}</span>
                </div>
                <div>
                  <span className="text-gray-400 text-[10px] font-bold block uppercase tracking-wider">WHATSAPP NUMBER</span>
                  <span className="text-theme-dark font-mono text-xs">{selectedStudent.whatsapp}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-gray-400 text-[10px] font-bold block uppercase tracking-wider">PAYMENT REFERENCE</span>
                  <span className="text-gray-600 font-mono text-xs">{selectedStudent.paymentReference}</span>
                </div>
                <div>
                  <span className="text-gray-400 text-[10px] font-bold block uppercase tracking-wider">REGISTRATION DATE</span>
                  <span className="text-theme-dark font-mono text-xs">{selectedStudent.registrationDate}</span>
                </div>
              </div>

              <div className="border-t border-[#E6DFD3] pt-4 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 font-medium">Course Price:</span>
                  <span className="font-bold text-theme-dark font-mono">₹{selectedStudent.amount}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 font-medium">Payment Status:</span>
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-semibold ${
                    selectedStudent.paymentStatus === 'Confirmed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {selectedStudent.paymentStatus}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 font-medium">Onboarding Email:</span>
                  <span className="text-theme-dark font-medium">{selectedStudent.emailStatus === 'Sent' ? '✅ Delivered' : '⏳ Awaiting Trigger'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 font-medium">WhatsApp Joined:</span>
                  <span className="text-theme-dark font-medium">{selectedStudent.whatsappJoined ? '✅ Group Joined' : '❌ Not Joined Yet'}</span>
                </div>
              </div>
            </div>
            <div className="bg-[#F5F2EB] p-4 border-t border-[#E6DFD3] flex justify-end gap-2">
              <button
                onClick={() => setSelectedStudent(null)}
                className="px-4 py-2 text-xs font-semibold text-gray-700 bg-white border border-[#E6DFD3] rounded-lg hover:bg-[#F5F2EB] active:bg-[#E6DFD3] transition"
              >
                Close
              </button>
              {selectedStudent.paymentStatus === 'Pending' && (
                <button
                  onClick={() => {
                    handleMarkAsPaid(selectedStudent.id);
                    setSelectedStudent(prev => prev ? { ...prev, paymentStatus: 'Confirmed' } : null);
                  }}
                  className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition"
                >
                  Confirm Payment
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
