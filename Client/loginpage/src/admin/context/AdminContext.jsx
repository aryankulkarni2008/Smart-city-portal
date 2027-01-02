import { useCallback, useEffect, useState } from 'react';
import { AdminContext } from './adminContextObject.js';
import {
  fetchNotifications,
  getAdminAuthStatus,
  logoutAdmin,
  markAllNotificationsRead,
  markNotificationRead,
} from '../services/adminApi.js';

export function AdminProvider({ children }) {
  const [auth, setAuth] = useState({
    loading: true,
    initialized: true,
    authenticated: false,
    admin: null,
    error: '',
  });
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notificationsLoading, setNotificationsLoading] = useState(false);

  const refreshAuth = useCallback(async () => {
    setAuth((prev) => ({ ...prev, loading: true, error: '' }));
    try {
      const data = await getAdminAuthStatus();
      const authorizedAdmin =
        data.authenticated && data.admin?.role === 'admin' ? data.admin : null;
      setAuth({
        loading: false,
        initialized: Boolean(data.initialized),
        authenticated: Boolean(authorizedAdmin),
        admin: authorizedAdmin,
        error: '',
      });
    } catch (err) {
      setAuth({
        loading: false,
        initialized: true,
        authenticated: false,
        admin: null,
        error: err.message || 'Unable to connect to the Smart City API server.',
      });
    }
  }, []);

  const refreshNotifications = useCallback(async () => {
    setNotificationsLoading(true);
    try {
      const data = await fetchNotifications();
      setNotifications(data.notifications || []);
      setUnreadCount(Number(data.unreadCount || 0));
    } catch {
      // Keep previous notification state if polling fails temporarily.
    } finally {
      setNotificationsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    getAdminAuthStatus()
      .then((data) => {
        if (!active) return;
        const authorizedAdmin =
          data.authenticated && data.admin?.role === 'admin' ? data.admin : null;
        setAuth({
          loading: false,
          initialized: Boolean(data.initialized),
          authenticated: Boolean(authorizedAdmin),
          admin: authorizedAdmin,
          error: '',
        });
      })
      .catch((err) => {
        if (!active) return;
        setAuth({
          loading: false,
          initialized: true,
          authenticated: false,
          admin: null,
          error: err.message || 'Unable to connect to the Smart City API server.',
        });
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!auth.authenticated) return undefined;

    let active = true;
    const syncNotifications = () => {
      fetchNotifications()
        .then((data) => {
          if (!active) return;
          setNotifications(data.notifications || []);
          setUnreadCount(Number(data.unreadCount || 0));
        })
        .catch(() => {
          // Keep previous notification state if polling fails temporarily.
        });
    };

    syncNotifications();
    const timer = window.setInterval(syncNotifications, 30000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [auth.authenticated]);

  const setAuthenticatedAdmin = useCallback((admin) => {
    setAuth({
      loading: false,
      initialized: true,
      authenticated: Boolean(admin),
      admin: admin || null,
      error: '',
    });
  }, []);

  const signOut = useCallback(async () => {
    try {
      await logoutAdmin();
    } finally {
      setAuth((prev) => ({
        ...prev,
        authenticated: false,
        admin: null,
      }));
      setNotifications([]);
      setUnreadCount(0);
    }
  }, []);

  const markRead = useCallback(async (requestId) => {
    const data = await markNotificationRead(requestId);
    setNotifications((prev) =>
      prev.map((item) =>
        item.requestId === requestId ? { ...item, isNotificationRead: true } : item
      )
    );
    setUnreadCount(Number(data.unreadCount || 0));
  }, []);

  const markAllRead = useCallback(async () => {
    await markAllNotificationsRead();
    setNotifications((prev) => prev.map((item) => ({ ...item, isNotificationRead: true })));
    setUnreadCount(0);
  }, []);

  return (
    <AdminContext.Provider
      value={{
        auth,
        refreshAuth,
        setAuthenticatedAdmin,
        signOut,
        notifications,
        unreadCount,
        setUnreadCount,
        notificationsLoading,
        refreshNotifications,
        markRead,
        markAllRead,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}
