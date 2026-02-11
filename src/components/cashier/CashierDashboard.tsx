import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Eye, CheckCircle, Clock, AlertCircle, LogOut } from 'lucide-react';

interface Order {
  order_id: number;
  order_code: string;
  order_status: string;
  customer_id?: number;
  total_amount?: string;
  created_at?: string;
}

export default function CashierDashboard() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [orders, setOrders] = useState<Order[]>([]);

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
      }
    };
    fetchOrders();
  }, []);

  const getStatusBadge = (status: string) => {
    const badges: Record<string, { bg: string; text: string; icon: any; label: string }> = {
      'preparing': {
        bg: 'bg-yellow-100',
        text: 'text-yellow-800',
        icon: Clock,
        label: 'กำลังจัดเตรียม'
      },
      'shipping': {
        bg: 'bg-blue-100',
        text: 'text-blue-800',
        icon: AlertCircle,
        label: 'ระหว่างจัดส่ง'
      },
      'received': {
        bg: 'bg-green-100',
        text: 'text-green-800',
        icon: CheckCircle,
        label: 'ได้รับแล้ว'
      }
    };
    const badge = badges[status] || { bg: 'bg-gray-100', text: 'text-gray-800', icon: AlertCircle, label: status };
    const Icon = badge.icon;
    return (
      <span className={`px-3 py-1 rounded-full text-sm ${badge.bg} ${badge.text} flex items-center gap-1 w-fit`}>
        <Icon className="w-4 h-4" />
        {badge.label}
      </span>
    );
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.order_id?.toString().includes(searchTerm) ||
                         order.order_code?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || order.order_status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = [
    { label: 'กำลังจัดเตรียม', value: orders.filter(o => o.order_status === 'preparing').length, color: 'bg-yellow-500' },
    { label: 'ระหว่างจัดส่ง', value: orders.filter(o => o.order_status === 'shipping').length, color: 'bg-blue-500' },
    { label: 'ได้รับแล้ว', value: orders.filter(o => o.order_status === 'received').length, color: 'bg-green-500' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl text-gray-900">Cashier Dashboard</h1>
              <p className="text-sm text-gray-600">จัดการและยืนยันคำสั่งซื้อ</p>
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
                <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center text-white text-xl`}>
                  {stat.value}
                </div>
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="ค้นหารหัสคำสั่งซื้อ"
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div className="flex gap-3">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none bg-white"
              >
                <option value="all">สถานะทั้งหมด</option>
                <option value="preparing">กำลังจัดเตรียม</option>
                <option value="shipping">ระหว่างจัดส่ง</option>
                <option value="received">ได้รับแล้ว</option>
              </select>
            </div>
          </div>
        </div>

        {/* Orders List */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b-2 border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">รหัสคำสั่งซื้อ</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">ชื่อลูกค้า</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">จำนวน</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">สถานะ</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">วันที่สั่งซื้อ</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">เพิ่มเติม</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.order_id} className="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="text-blue-600">#{order.order_id} - {order.order_code}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-gray-900">ID: {order.customer_id}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-900">
                      ฿{order.total_amount || '0'}
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(order.order_status)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {order.created_at ? new Date(order.created_at).toLocaleDateString('th-TH') : 'N/A'}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => navigate(`/cashier/order/${order.order_id}`, { state: { order } })}
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
