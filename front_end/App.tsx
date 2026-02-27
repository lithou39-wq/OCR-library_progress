
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';

// 动态导入视图组件
import Login from './views/Login';
import Register from './views/Register';
import ChangePassword from './views/ChangePassword';
import Home from './views/Home';
import AddMenu from './views/AddMenu';
import PhotoAdd from './views/PhotoAdd';
import ManualAddition from './views/ManualAddition';
import SearchBook from './views/SearchBook';
import RemoveBook from './views/RemoveBook';
import StartRemove from './views/StartRemove';
import Check from './views/check';
import ChangeUserPassword from './views/changeuserpassword';
import History from './views/history';

// 路由卫士
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isLoggedIn } = useAuth();
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const AppContent: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const getTitle = () => {
    switch (location.pathname) {
      case '/history': return "历史记录";
      case '/profile': return "个人中心";
      case '/login': return "系统鉴权中心";
      case '/register': return "新用户注册";
      case '/change-password': return "安全设置";
      case '/add-menu': return "录入控制台";
      case '/photo-add': return "智能视觉扫描";
      case '/manual-add': return "传统手动录入";
      case '/search-book': return "书籍库检索";
      case '/remove-book': return "调用控制中心";
      case '/start-remove': return "执行书籍调度";
      case '/verify-key': return "安全身份核验";
      case '/reset-password': return "账户密码重置";
      default: return "智能图书管理系统";
    }
  };

  const showBack = !['/', '/login'].includes(location.pathname);
  const handleBack = () => navigate(-1);

  return (
    <Layout title={getTitle()} onBack={showBack ? handleBack : undefined}>
      <Routes>
        {/* 受保护路由 */}
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
        <Route path="/add-menu" element={<ProtectedRoute><AddMenu /></ProtectedRoute>} />
        <Route path="/photo-add" element={<ProtectedRoute><PhotoAdd /></ProtectedRoute>} />
        <Route path="/manual-add" element={<ProtectedRoute><ManualAddition /></ProtectedRoute>} />
        <Route path="/search-book" element={<ProtectedRoute><SearchBook /></ProtectedRoute>} />
        <Route path="/remove-book" element={<ProtectedRoute><RemoveBook /></ProtectedRoute>} />
        <Route path="/start-remove" element={<ProtectedRoute><StartRemove /></ProtectedRoute>} />

        {/* 公开路由 */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/change-password" element={<ChangePassword />} />
        <Route path="/verify-key" element={<Check />} />
        <Route path="/reset-password" element={<ChangeUserPassword />} />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
