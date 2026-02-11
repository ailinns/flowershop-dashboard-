import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, LogOut, Package, CheckCircle, Clock, MapPin, Truck } from 'lucide-react';

interface Delivery {
  order_id: number;
  order_code: string;
  order_status: string;
  customer_id?: number;
  customer_note?: string;
  total_amount?: string;
  created_at?: string;
}

export default function RiderDashboard() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);

  // Load deliveries from API
  useEffect(() => {
    const fetchDeliveries = async () => {
      try {
        const res = await fetch("http://localhost:3001/api/orders/");
        if (res.ok) {
          const data = await res.json();
          console.log("Orders fetched:", data);
          setDeliveries(data);
        } else {
          console.error("API error:", res.status, res.statusText);
        }
      } catch (err) {
        console.error("Error loading deliveries:", err);
        // Fallback to localStorage if API fails
        const savedDeliveries = localStorage.getItem('rider_deliveries');
        if (savedDeliveries) {
          setDeliveries(JSON.parse(savedDeliveries));
        }
      }
    };
    fetchDeliveries();
  }, []);

  const filteredDeliveries = deliveries.filter(delivery =>
    delivery.order_id?.toString().includes(searchTerm) ||
    delivery.order_code?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeFilter = statusFilter === 'all' 
    ? filteredDeliveries 
    : filteredDeliveries.filter(d => d.order_status === statusFilter);

  const stats = [
    { 
      label: 'กำลังเตรียม', 
      value: deliveries.filter(d => d.order_status === 'preparing').length, 
      color: 'bg-blue-500',
      icon: Package
    },
    { 
      label: 'ระหว่างจัดส่ง', 
      value: deliveries.filter(d => d.order_status === 'shipping').length, 
      color: 'bg-yellow-500',
      icon: Truck
    },
    { 
      label: 'ได้รับแล้ว', 
      value: deliveries.filter(d => d.order_status === 'received').length, 
      color: 'bg-green-500',
      icon: CheckCircle
    }
  ];

  const getStatusBadge = (status: string) => {
    const badges: { [key: string]: { bg: string; text: string; label: string } } = {
      'assigned': { bg: 'bg-blue-100', text: 'text-blue-800', label: 'พร้อมจัดส่ง' },
      'in-transit': { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'ระหว่างจัดส่ง' },
      'delivered': { bg: 'bg-green-100', text: 'text-green-800', label: 'จัดส่งสำเร็จ' },
      'failed': { bg: 'bg-red-100', text: 'text-red-800', label: 'จัดส่งล้มเหลว' },
      'shipping': { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'ระหว่างจัดส่ง' },
      'preparing': { bg: 'bg-blue-100', text: 'text-blue-800', label: 'กำลังเตรียม' },
      'received': { bg: 'bg-green-100', text: 'text-green-800', label: 'ได้รับแล้ว' }
    };
    const badge = badges[status];
    return (
      <span className={`px-3 py-1 rounded-full text-sm ${badge?.bg || 'bg-gray-100'} ${badge?.text || 'text-gray-800'}`}>
        {badge?.label || status}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl text-gray-900">Rider Dashboard</h1>
              <p className="text-sm text-gray-600">จัดการเตรียมจัดส่งสินค้า</p>
            </div>
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span>ออกจากระบบ</span>
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-3xl text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ค้นหารหัสคำสั่งซื้อ"
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Deliveries List */}
        <div className="space-y-4">
          {activeFilter.map(delivery => (
            <div
              key={delivery.order_id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => navigate(`/rider/delivery/${delivery.order_id}`, { state: { delivery } })}
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                {/* Left Section */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl text-blue-600 mb-1">#{delivery.order_id} - {delivery.order_code}</h3>
                      <p className="text-gray-900">Order Amount: ฿{delivery.total_amount}</p>
                    </div>
                    <div className="flex gap-2">
                      {getStatusBadge(delivery.order_status)}
                    </div>
                  </div>

                  <div className="space-y-2 mb-3">
                    <div className="flex items-start gap-2 text-gray-600">
                      <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Customer ID: {delivery.customer_id}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>📝 {delivery.customer_note || 'No special notes'}</span>
                    </div>
                  </div>

                  {delivery.order_status === 'shipping' && (
                    <div className="text-sm text-yellow-600">
                      Status: Delivering...
                    </div>
                  )}

                  {delivery.order_status === 'received' && (
                    <div className="text-sm text-green-600">
                      Status: Delivered ✓
                    </div>
                  )}

                  {delivery.order_status === 'preparing' && (
                    <div className="text-sm text-blue-600">
                      Status: Being prepared...
                    </div>
                  )}
                </div>

                {/* Action Button */}
                <div>
                  <button className="px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors whitespace-nowrap">
                    รายละเอียด
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
