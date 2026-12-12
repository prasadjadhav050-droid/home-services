import { FaShieldAlt } from 'react-icons/fa'
import DashboardLayout from './DashboardLayout'
import { useNotifications } from '../hooks/useNotifications'

const adminBrand = (
  <>
    <span
      className="stat-icon"
      style={{
        background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
        color: '#fff',
        width: 34,
        height: 34,
        borderRadius: 10,
        boxShadow: '0 6px 14px rgba(79,70,229,.42)',
      }}
    >
      <FaShieldAlt />
    </span>
    <span>Admin<span style={{ color: '#a78bfa' }}>Console</span></span>
  </>
)

const AdminLayout = () => {
  const { unread } = useNotifications()
  const items = [
    {
      label: 'Overview',
      items: [
        { to: '/admin/dashboard', label: 'Dashboard', icon: 'FaThLarge', end: true },
        { to: '/admin/reports', label: 'Reports', icon: 'FaChartBar' },
      ],
    },
    {
      label: 'Management',
      items: [
        { to: '/admin/users', label: 'Users', icon: 'FaUsers' },
        { to: '/admin/services', label: 'Services', icon: 'FaTools' },
        { to: '/admin/bookings', label: 'Bookings', icon: 'FaClipboardCheck' },
        { to: '/admin/payments', label: 'Payments', icon: 'FaMoneyBillWave' },
        { to: '/admin/reviews', label: 'Reviews & Disputes', icon: 'FaComments' },
      ],
    },
    {
      label: 'Account',
      items: [
        { to: '/admin/notifications', label: 'Notifications', icon: 'FaBell', badge: unread || undefined },
      ],
    },
  ]
  return <DashboardLayout items={items} brand={adminBrand} />
}

export default AdminLayout