import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, LogOut, Clock, CheckCircle, Package } from 'lucide-react';

interface Order {
  order_id: number;
  order_code: string;
  order_status: string;
  customer_id?: number;
  total_amount?: string;
  created_at?: string;
}

export default function FloristDashboard() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedStatuses, setSelectedStatuses] = useState<Record<string, string>>({});

  // Load orders from API
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch("http://localhost:3001/api/orders/");
        if (res.ok) {
          const data = await res.json();
          console.log("Orders fetched:", data);
          setOrders(data);
        }
      } catch (err) {
        console.error("Error loading orders:", err);
        // Fallback to localStorage if API fails
        const savedOrders = localStorage.getItem('florist_orders');
        if (savedOrders) {
          setOrders(JSON.parse(savedOrders));
        }
      }
    };
    fetchOrders();
  }, []);

  const filteredOrders = orders.filter(order =>
    order.order_id?.toString().includes(searchTerm) ||
    order.order_code?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = [
    { label: 'กำลังจัดเตรียม', value: orders.filter(o => o.order_status === 'preparing').length, color: 'bg-yellow-500', icon: Clock },
    { label: 'ระหว่างจัดส่ง', value: orders.filter(o => o.order_status === 'shipping').length, color: 'bg-blue-500', icon: Package },
    { label: 'ได้รับแล้ว', value: orders.filter(o => o.order_status === 'received').length, color: 'bg-green-500', icon: CheckCircle }
  ];

  const getStatusBadge = (status: string) => {
    const badges: Record<string, { bg: string; text: string; label: string }> = {
      'preparing': { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'กำลังจัดเตรียม' },
      'shipping': { bg: 'bg-blue-100', text: 'text-blue-800', label: 'ระหว่างจัดส่ง' },
      'received': { bg: 'bg-green-100', text: 'text-green-800', label: 'ได้รับแล้ว' }
    };
    const badge = badges[status] || { bg: 'bg-gray-100', text: 'text-gray-800', label: status };
    return (
      <span className={`px-3 py-1 rounded-full text-sm ${badge.bg} ${badge.text}`}>
        {badge.label}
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
              <h1 className="text-2xl text-gray-900">Florist Dashboard</h1>
              <p className="text-sm text-gray-600">จัดเตรียมดอกไม้</p>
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

        {/* Orders Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredOrders.map(order => (
            <div
              key={order.order_id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => navigate(`/florist/order/${order.order_id}`, { state: { order } })}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl text-blue-600 mb-1">#{order.order_id} - {order.order_code}</h3>
                  <p className="text-gray-900">Customer ID: {order.customer_id}</p>
                </div>
              </div>

              <div className="mb-4 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">วันที่สั่งซื้อ :</p>
                <p className="text-gray-900">{order.created_at ? new Date(order.created_at).toLocaleDateString('th-TH') : 'N/A'}</p>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">จำนวนเงิน :</span>
                  <span className="text-gray-900">฿{order.total_amount || '0'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">สถานะ :</span>
                  <span className="text-gray-900">{order.order_status}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t-2 border-gray-100">
                {getStatusBadge(order.order_status)}
                <button
                  onClick={(e) => { e.stopPropagation(); navigate(`/florist/order/${order.order_id}`, { state: { order } }); }}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  รายละเอียดคำสั่งซื้อ
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
