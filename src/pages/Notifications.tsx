import React from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { formatDistanceToNow } from 'date-fns';
import { Bell, Calendar, Clock, DollarSign, Info } from 'lucide-react';

export const Notifications = () => {
  const { user } = useAuth();
  const { notifications, setNotifications } = useData();
  const myNotifications = notifications.filter(n => n.userId === user?.id).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => n.userId === user?.id ? { ...n, read: true } : n));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'leave': return <Calendar size={20} className="text-blue-500" />;
      case 'attendance': return <Clock size={20} className="text-orange-500" />;
      case 'payroll': return <DollarSign size={20} className="text-green-500" />;
      default: return <Info size={20} className="text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-sm text-gray-500 mt-1">Stay updated with your latest alerts.</p>
        </div>
        <button 
          onClick={handleMarkAllRead}
          className="text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          Mark all as read
        </button>
      </div>

      <div className="space-y-4">
        {myNotifications.length > 0 ? myNotifications.map(notification => (
          <Card key={notification.id} className={`${notification.read ? 'bg-white' : 'bg-blue-50/50 border-blue-100'} transition-colors`}>
            <CardContent className="p-4 flex gap-4">
              <div className="mt-1">
                {getIcon(notification.type)}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className={`text-sm font-medium ${notification.read ? 'text-gray-900' : 'text-blue-900'}`}>
                    {notification.title}
                  </h3>
                  <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
                    {formatDistanceToNow(new Date(notification.date), { addSuffix: true })}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mt-1">{notification.description}</p>
              </div>
            </CardContent>
          </Card>
        )) : (
          <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed">
            <Bell size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-900">No notifications</h3>
            <p className="text-gray-500 mt-1">You're all caught up!</p>
          </div>
        )}
      </div>
    </div>
  );
};
