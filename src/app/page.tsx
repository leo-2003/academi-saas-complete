'use client'

import React, { useState, useEffect } from 'react';
import { 
  Users, 
  BookOpen, 
  FileText, 
  BarChart3, 
  Settings, 
  Bell, 
  Search, 
  Menu, 
  X, 
  LogOut,
  Plus,
  User,
  GraduationCap,
  Shield,
  Building,
  Edit,
  Trash2,
  TrendingUp,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  Mail,
  Home,
  ArrowUp,
  Activity,
  Target,
  Award,
  UserCheck,
  BookMarked,
  ClipboardCheck,
  TrendingDown
} from 'lucide-react';

const AcademiSaaS = () => {
  // Estado principal
  const [currentView, setCurrentView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [stats, setStats] = useState({});
  const [recentActivity, setRecentActivity] = useState([]);

  // Datos demo del usuario actual
  const currentUser = {
    id: '1',
    name: 'María González',
    email: 'director@demo.com',
    role: 'DIRECTOR',
    avatar: '👩‍💼',
    institution: 'Instituto Demo'
  };

  // Datos demo de estudiantes
  const students = [
    { id: '1', name: 'Juan Pérez', matricula: '2024001', group: '1A', average: 8.5, status: 'active', trend: 'up' },
    { id: '2', name: 'María Torres', matricula: '2024002', group: '1A', average: 9.1, status: 'active', trend: 'up' },
    { id: '3', name: 'Carlos Mendoza', matricula: '2024003', group: '1B', average: 7.8, status: 'active', trend: 'down' },
    { id: '4', name: 'Ana Rodríguez', matricula: '2024004', group: '1A', average: 9.3, status: 'active', trend: 'up' },
    { id: '5', name: 'Luis Hernández', matricula: '2024005', group: '1B', average: 8.7, status: 'active', trend: 'up' },
    { id: '6', name: 'Sofia García', matricula: '2024006', group: '2A', average: 9.0, status: 'active', trend: 'up' }
  ];

  // Datos demo de usuarios/personal
  const users = [
    { id: '1', name: 'María González', email: 'director@demo.com', role: 'DIRECTOR', avatar: '👩‍💼', status: 'active', lastLogin: '2024-08-28T10:30:00' },
    { id: '2', name: 'Carlos Ruiz', email: 'coordinador@demo.com', role: 'COORDINATOR', avatar: '👨‍🏫', status: 'active', lastLogin: '2024-08-28T09:15:00' },
    { id: '3', name: 'Laura Sánchez', email: 'profesor@demo.com', role: 'TEACHER', avatar: '👩‍🏫', status: 'active', lastLogin: '2024-08-28T08:45:00' },
    { id: '4', name: 'Pedro López', email: 'admin@demo.com', role: 'ADMINISTRATIVE', avatar: '👨‍💼', status: 'active', lastLogin: '2024-08-27T16:20:00' },
    { id: '5', name: 'Ana Martínez', email: 'profesora2@demo.com', role: 'TEACHER', avatar: '👩‍🏫', status: 'active', lastLogin: '2024-08-28T07:30:00' }
  ];

  // Datos demo de tareas recientes
  const recentAssignments = [
    {
      id: '1',
      title: 'Resolver ecuaciones lineales',
      subject: 'Matemáticas',
      group: '1A',
      dueDate: '2024-09-15',
      submissions: 12,
      totalStudents: 15,
      status: 'active',
      teacher: 'Laura Sánchez',
      type: 'HOMEWORK'
    },
    {
      id: '2',
      title: 'Investigación sistema solar',
      subject: 'Ciencias',
      group: '1A',
      dueDate: '2024-09-20',
      submissions: 8,
      totalStudents: 15,
      status: 'active',
      teacher: 'Ana Martínez',
      type: 'PROJECT'
    },
    {
      id: '3',
      title: 'Ensayo Historia de México',
      subject: 'Historia',
      group: '1B',
      dueDate: '2024-09-18',
      submissions: 10,
      totalStudents: 13,
      status: 'active',
      teacher: 'Carlos Ruiz',
      type: 'ESSAY'
    },
    {
      id: '4',
      title: 'Quiz Química Orgánica',
      subject: 'Química',
      group: '2A',
      dueDate: '2024-09-12',
      submissions: 18,
      totalStudents: 20,
      status: 'active',
      teacher: 'Laura Sánchez',
      type: 'QUIZ'
    }
  ];

  useEffect(() => {
    // Simular carga de datos
    setStats({
      totalStudents: students.length,
      totalTeachers: users.filter(u => u.role === 'TEACHER').length,
      totalCoordinators: users.filter(u => u.role === 'COORDINATOR').length,
      totalAdmin: users.filter(u => u.role === 'ADMINISTRATIVE').length,
      pendingAssignments: 5,
      averageGrade: 8.7,
      attendanceRate: 94.5,
      completedAssignments: 23,
      activeGroups: 4
    });

    setRecentActivity([
      {
        id: '1',
        type: 'assignment_created',
        message: 'Nueva tarea creada: Resolver ecuaciones lineales',
        time: '2 horas',
        icon: BookOpen,
        color: 'text-blue-600',
        user: 'Laura Sánchez'
      },
      {
        id: '2',
        type: 'student_registered',
        message: 'Nuevo estudiante registrado: Sofia García',
        time: '4 horas',
        icon: User,
        color: 'text-green-600',
        user: 'María González'
      },
      {
        id: '3',
        type: 'grade_updated',
        message: 'Calificaciones actualizadas en Matemáticas - Grupo 1A',
        time: '6 horas',
        icon: BarChart3,
        color: 'text-purple-600',
        user: 'Laura Sánchez'
      },
      {
        id: '4',
        type: 'submission_received',
        message: 'Juan Pérez entregó tarea de Historia',
        time: '8 horas',
        icon: ClipboardCheck,
        color: 'text-orange-600',
        user: 'Sistema'
      },
      {
        id: '5',
        type: 'user_login',
        message: 'Carlos Ruiz inició sesión',
        time: '1 día',
        icon: UserCheck,
        color: 'text-indigo-600',
        user: 'Sistema'
      }
    ]);

    setNotifications([
      { id: '1', title: 'Nueva entrega recibida', message: 'Juan Pérez entregó su tarea de Matemáticas', time: '5 min', unread: true, type: 'submission' },
      { id: '2', title: 'Reunión programada', message: 'Junta de profesores mañana 10:00 AM', time: '1 hora', unread: true, type: 'meeting' },
      { id: '3', title: 'Reporte mensual listo', message: 'Reporte de septiembre disponible para descarga', time: '3 horas', unread: false, type: 'report' },
      { id: '4', title: 'Pago recibido', message: 'Colegiatura de Ana Rodríguez procesada', time: '5 horas', unread: false, type: 'payment' },
      { id: '5', title: 'Recordatorio', message: 'Fecha límite para calificaciones: mañana', time: '1 día', unread: true, type: 'reminder' }
    ]);
  }, []);

  // Header Component
  const Header = () => (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-xl">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">AcademiSaaS</h1>
              <p className="text-sm text-gray-600">{currentUser.institution}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative hidden md:block">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar estudiantes, tareas..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent w-80 bg-gray-50"
            />
          </div>

          <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors">
            <Bell className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {notifications.filter(n => n.unread).length}
            </span>
          </button>

          <div className="flex items-center space-x-3 border-l border-gray-200 pl-4">
            <div className="text-right hidden md:block">
              <p className="text-sm font-medium text-gray-900">{currentUser.name}</p>
              <p className="text-xs text-gray-600 capitalize">{currentUser.role.toLowerCase()}</p>
            </div>
            <div className="text-2xl bg-gradient-to-r from-blue-100 to-purple-100 p-2 rounded-full">
              {currentUser.avatar}
            </div>
            <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );

  // Sidebar Component
  const Sidebar = () => {
    const menuItems = [
      { id: 'dashboard', label: 'Dashboard', icon: Home, color: 'text-blue-600' },
      { id: 'students', label: 'Estudiantes', icon: GraduationCap, color: 'text-green-600' },
      { id: 'assignments', label: 'Tareas', icon: BookOpen, color: 'text-purple-600' },
      { id: 'grades', label: 'Calificaciones', icon: Award, color: 'text-orange-600' },
      { id: 'users', label: 'Personal', icon: Users, color: 'text-indigo-600' },
      { id: 'analytics', label: 'Analytics', icon: TrendingUp, color: 'text-pink-600' },
      { id: 'documents', label: 'Documentos', icon: FileText, color: 'text-gray-600' },
      { id: 'settings', label: 'Configuración', icon: Settings, color: 'text-gray-600' }
    ];

    return (
      <>
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <aside className={`
          fixed left-0 top-0 h-full bg-white border-r border-gray-200 w-64 transform transition-transform duration-300 ease-in-out z-40
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:h-screen
        `}>
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-xl">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">Panel Admin</h2>
                <p className="text-xs text-gray-500">Gestión Académica</p>
              </div>
            </div>
          </div>

          <nav className="mt-6 px-3">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentView(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`
                    w-full flex items-center space-x-3 px-4 py-3 text-left rounded-xl mb-1 transition-all duration-200
                    ${currentView === item.id 
                      ? 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 border-l-4 border-blue-600 shadow-sm' 
                      : 'hover:bg-gray-50 text-gray-700'
                    }
                  `}
                >
                  <Icon className={`w-5 h-5 ${currentView === item.id ? 'text-blue-600' : item.color}`} />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">{currentUser.avatar}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate text-gray-900">{currentUser.name}</p>
                <p className="text-xs text-gray-500 truncate">{currentUser.email}</p>
              </div>
            </div>
          </div>
        </aside>
      </>
    );
  };

  // Dashboard Component
  const Dashboard = () => {
    const statsCards = [
      { 
        label: 'Estudiantes Activos', 
        value: stats.totalStudents || 0, 
        icon: GraduationCap, 
        color: 'from-blue-500 to-blue-600',
        change: '+12%',
        changeType: 'positive',
        description: 'vs mes anterior'
      },
      { 
        label: 'Personal Docente', 
        value: stats.totalTeachers || 0, 
        icon: Users, 
        color: 'from-green-500 to-green-600',
        change: '+3%',
        changeType: 'positive',
        description: 'nuevos profesores'
      },
      { 
        label: 'Promedio General', 
        value: stats.averageGrade || 0, 
        icon: Award, 
        color: 'from-purple-500 to-purple-600',
        change: '+0.2',
        changeType: 'positive',
        description: 'puntos más'
      },
      { 
        label: 'Tareas Activas', 
        value: recentAssignments.length, 
        icon: BookMarked, 
        color: 'from-orange-500 to-orange-600',
        change: '+8',
        changeType: 'positive',
        description: 'esta semana'
      }
    ];

    return (
      <div className="p-6 space-y-8 bg-gray-50 min-h-screen">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 rounded-2xl p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">¡Hola, {currentUser.name}! 👋</h1>
              <p className="text-blue-100 text-lg">Panel de control - {currentUser.institution}</p>
              <p className="text-blue-200 text-sm mt-2">Hoy es {new Date().toLocaleDateString('es-MX', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</p>
            </div>
            <div className="hidden md:block">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <Calendar className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className={`bg-gradient-to-r ${stat.color} p-3 rounded-xl`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className={`text-sm font-medium flex items-center ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.changeType === 'positive' ? <ArrowUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                    {stat.change}
                  </div>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-xs text-gray-500">{stat.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900 flex items-center">
                <Activity className="w-5 h-5 mr-2 text-blue-600" />
                Actividad Reciente
              </h3>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                Ver todo
              </button>
            </div>
            <div className="space-y-4">
              {recentActivity.map((activity) => {
                const Icon = activity.icon;
                return (
                  <div key={activity.id} className="flex items-start space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className={`p-2 rounded-lg bg-gray-100`}>
                      <Icon className={`w-4 h-4 ${activity.color}`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                      <div className="flex items-center justify-between mt-1">
                        <p className="text-xs text-gray-500">Por {activity.user}</p>
                        <p className="text-xs text-gray-500">Hace {activity.time}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Actions & Notifications */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Target className="w-5 h-5 mr-2 text-purple-600" />
                Acciones Rápidas
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => setCurrentView('students')}
                  className="flex flex-col items-center p-4 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors group"
                >
                  <Plus className="w-6 h-6 text-blue-600 mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-medium text-blue-700">Estudiante</span>
                </button>
                <button 
                  onClick={() => setCurrentView('assignments')}
                  className="flex flex-col items-center p-4 rounded-xl bg-green-50 hover:bg-green-100 transition-colors group"
                >
                  <BookOpen className="w-6 h-6 text-green-600 mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-medium text-green-700">Tarea</span>
                </button>
                <button 
                  onClick={() => setCurrentView('users')}
                  className="flex flex-col items-center p-4 rounded-xl bg-purple-50 hover:bg-purple-100 transition-colors group"
                >
                  <Users className="w-6 h-6 text-purple-600 mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-medium text-purple-700">Usuario</span>
                </button>
                <button 
                  onClick={() => setCurrentView('analytics')}
                  className="flex flex-col items-center p-4 rounded-xl bg-orange-50 hover:bg-orange-100 transition-colors group"
                >
                  <BarChart3 className="w-6 h-6 text-orange-600 mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-medium text-orange-700">Reportes</span>
                </button>
              </div>
            </div>

            {/* Notifications */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <Bell className="w-5 h-5 mr-2 text-yellow-600" />
                  Notificaciones
                </h3>
                <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full">
                  {notifications.filter(n => n.unread).length} nuevas
                </span>
              </div>
              <div className="space-y-3">
                {notifications.slice(0, 4).map((notification) => (
                  <div key={notification.id} className={`p-3 rounded-xl ${
                    notification.unread ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'
                  }`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{notification.title}</p>
                        <p className="text-xs text-gray-600 mt-1">{notification.message}</p>
                      </div>
                      {notification.unread && (
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-2">{notification.time}</p>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium">
                Ver todas las notificaciones
              </button>
            </div>
          </div>
        </div>

        {/* Recent Assignments */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900 flex items-center">
              <BookMarked className="w-5 h-5 mr-2 text-green-600" />
              Tareas Activas
            </h3>
            <button 
              onClick={() => setCurrentView('assignments')}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              Ver todas
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {recentAssignments.map((assignment) => (
              <div key={assignment.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 text-sm mb-1">{assignment.title}</h4>
                    <p className="text-xs text-gray-600">{assignment.subject} • {assignment.group}</p>
                    <p className="text-xs text-gray-500">Por {assignment.teacher}</p>
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    assignment.type === 'HOMEWORK' ? 'bg-blue-100 text-blue-800' :
                    assignment.type === 'PROJECT' ? 'bg-purple-100 text-purple-800' :
                    assignment.type === 'QUIZ' ? 'bg-orange-100 text-orange-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {assignment.type}
                  </span>
                </div>
                
                <div className="flex items-center justify-between text-xs mb-3">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-3 h-3 text-gray-400" />
                    <span className="text-gray-600">
                      {new Date(assignment.dueDate).toLocaleDateString('es-MX')}
                    </span>
                  </div>
                  <div className="text-gray-600">
                    {assignment.submissions}/{assignment.totalStudents} entregas
                  </div>
                </div>
                
                <div className="mb-3">
                  <div className="bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all"
                      style={{ width: `${(assignment.submissions / assignment.totalStudents) * 100}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <button className="flex-1 bg-blue-50 text-blue-600 px-2 py-1 rounded text-xs hover:bg-blue-100 transition-colors">
                    Ver detalles
                  </button>
                  <button className="flex-1 bg-gray-50 text-gray-600 px-2 py-1 rounded text-xs hover:bg-gray-100 transition-colors">
                    Entregas
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Students Component
  const StudentsManagement = () => (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center">
            <GraduationCap className="w-8 h-8 mr-3 text-blue-600" />
            Estudiantes
          </h1>
          <p className="text-gray-600 mt-1">Gestión completa de estudiantes registrados</p>
        </div>
        <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all flex items-center space-x-2 shadow-lg">
          <Plus className="w-5 h-5" />
          <span>Nuevo Estudiante</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {students.map((student) => (
          <div key={student.id} className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg">
                  {student.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{student.name}</h3>
                  <p className="text-sm text-gray-600">{student.matricula}</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold mb-2">
                  {student.group}
                </span>
                <div className="flex items-center">
                  {student.trend === 'up' ? (
                    <ArrowUp className="w-4 h-4 text-green-600" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-600" />
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Promedio General</span>
                <span className={`text-lg font-bold ${
                  student.average >= 9 ? 'text-green-600' :
                  student.average >= 8 ? 'text-blue-600' :
                  student.average >= 7 ? 'text-orange-600' : 'text-red-600'
                }`}>
                  {student.average}
                </span>
              </div>
              <div className="bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all ${
                    student.average >= 9 ? 'bg-gradient-to-r from-green-500 to-green-600' :
                    student.average >= 8 ? 'bg-gradient-to-r from-blue-500 to-blue-600' :
                    student.average >= 7 ? 'bg-gradient-to-r from-orange-500 to-orange-600' :
                    'bg-gradient-to-r from-red-500 to-red-600'
                  }`}
                  style={{ width: `${(student.average / 10) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="flex space-x-2 mt-6 pt-4 border-t border-gray-200">
              <button className="flex-1 bg-blue-50 text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium">
                Ver Perfil
              </button>
              <button className="flex-1 bg-gray-50 text-gray-600 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors text-sm font-medium">
                Calificaciones
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Users Management Component
  const UsersManagement = () => (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center">
            <Users className="w-8 h-8 mr-3 text-green-600" />
            Personal del Instituto
          </h1>
          <p className="text-gray-600 mt-1">Administración de usuarios y roles</p>
        </div>
        <button className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-6 py-3 rounded-xl hover:from-green-700 hover:to-blue-700 transition-all flex items-center space-x-2 shadow-lg">
          <Plus className="w-5 h-5" />
          <span>Nuevo Usuario</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Usuario</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rol</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Último Acceso</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="text-2xl mr-4 bg-gradient-to-r from-blue-100 to-purple-100 p-2 rounded-full">
                        {user.avatar}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{user.name}</div>
                        <div className="text-sm text-gray-500">ID: {user.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                      user.role === 'DIRECTOR' ? 'bg-purple-100 text-purple-800' :
                      user.role === 'COORDINATOR' ? 'bg-blue-100 text-blue-800' :
                      user.role === 'TEACHER' ? 'bg-green-100 text-green-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(user.lastLogin).toLocaleDateString('es-MX')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                      <div className="w-2 h-2 bg-green-600 rounded-full mr-2 mt-0.5"></div>
                      Activo
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900 p-2 rounded-lg hover:bg-blue-50 transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-900 p-2 rounded-lg hover:bg-red-50 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // Assignments Component
  const AssignmentsManagement = () => (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center">
            <BookOpen className="w-8 h-8 mr-3 text-purple-600" />
            Tareas y Asignaciones
          </h1>
          <p className="text-gray-600 mt-1">Sistema completo de gestión de tareas</p>
        </div>
        <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all flex items-center space-x-2 shadow-lg">
          <Plus className="w-5 h-5" />
          <span>Nueva Tarea</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {recentAssignments.map((assignment) => (
          <div key={assignment.id} className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 text-lg mb-2">{assignment.title}</h3>
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                    {assignment.subject}
                  </span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                    {assignment.group}
                  </span>
                </div>
                <p className="text-sm text-gray-600">Por {assignment.teacher}</p>
              </div>
              <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                assignment.type === 'HOMEWORK' ? 'bg-blue-100 text-blue-800' :
                assignment.type === 'PROJECT' ? 'bg-purple-100 text-purple-800' :
                assignment.type === 'QUIZ' ? 'bg-orange-100 text-orange-800' :
                'bg-green-100 text-green-800'
              }`}>
                {assignment.type}
              </span>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">
                    Vence: {new Date(assignment.dueDate).toLocaleDateString('es-MX', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                <div className="text-gray-600">
                  {assignment.submissions}/{assignment.totalStudents} entregas
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">Progreso</span>
                  <span className="font-medium text-gray-900">
                    {Math.round((assignment.submissions / assignment.totalStudents) * 100)}%
                  </span>
                </div>
                <div className="bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-purple-500 to-blue-500 h-3 rounded-full transition-all"
                    style={{ width: `${(assignment.submissions / assignment.totalStudents) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="flex space-x-2 mt-6 pt-4 border-t border-gray-200">
              <button className="flex-1 bg-purple-50 text-purple-600 px-3 py-2 rounded-lg hover:bg-purple-100 transition-colors text-sm font-medium">
                Ver Detalles
              </button>
              <button className="flex-1 bg-blue-50 text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium">
                Entregas ({assignment.submissions})
              </button>
              <button className="px-3 py-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
                <Edit className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Email Automation Preview */}
      <div className="mt-8 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 border border-green-200">
        <div className="flex items-center space-x-3 mb-4">
          <div className="bg-green-500 p-2 rounded-lg">
            <Mail className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">🚀 Notificaciones Automáticas Activas</h3>
            <p className="text-sm text-gray-600">Emails profesionales se envían automáticamente</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-xl border border-gray-200">
            <div className="flex items-center space-x-2 mb-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-gray-900">Al crear tarea</span>
            </div>
            <p className="text-xs text-gray-600">Los estudiantes reciben email automáticamente con detalles de la tarea</p>
          </div>
          
          <div className="bg-white p-4 rounded-xl border border-gray-200">
            <div className="flex items-center space-x-2 mb-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-gray-900">Al entregar tarea</span>
            </div>
            <p className="text-xs text-gray-600">Los profesores reciben notificación inmediata de nuevas entregas</p>
          </div>
        </div>
      </div>
    </div>
  );

  // Analytics Component
  const AnalyticsView = () => (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center">
          <TrendingUp className="w-8 h-8 mr-3 text-pink-600" />
          Analytics y Reportes
        </h1>
        <p className="text-gray-600 mt-1">Métricas detalladas y análisis de rendimiento</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-3 rounded-xl">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="text-green-600 text-sm font-medium">+15%</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">156</h3>
          <p className="text-sm text-gray-600">Estudiantes Activos</p>
          <p className="text-xs text-gray-500 mt-1">vs mes anterior</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-gradient-to-r from-green-500 to-green-600 p-3 rounded-xl">
              <BookMarked className="w-6 h-6 text-white" />
            </div>
            <span className="text-green-600 text-sm font-medium">+8</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">47</h3>
          <p className="text-sm text-gray-600">Tareas Completadas</p>
          <p className="text-xs text-gray-500 mt-1">esta semana</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-3 rounded-xl">
              <Award className="w-6 h-6 text-white" />
            </div>
            <span className="text-green-600 text-sm font-medium">+0.3</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">8.7</h3>
          <p className="text-sm text-gray-600">Promedio General</p>
          <p className="text-xs text-gray-500 mt-1">todos los grupos</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-3 rounded-xl">
              <UserCheck className="w-6 h-6 text-white" />
            </div>
            <span className="text-green-600 text-sm font-medium">+2.1%</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">94.5%</h3>
          <p className="text-sm text-gray-600">Asistencia</p>
          <p className="text-xs text-gray-500 mt-1">promedio mensual</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Rendimiento por Grupo</h3>
          
          <div className="space-y-4">
            {['1A', '1B', '2A', '2B'].map((group, index) => {
              const performance = [88, 92, 85, 90][index];
              return (
                <div key={group} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className="bg-blue-100 text-blue-600 w-10 h-10 rounded-lg flex items-center justify-center font-bold">
                      {group}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Grupo {group}</p>
                      <p className="text-sm text-gray-600">{[15, 13, 18, 16][index]} estudiantes</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">{performance}%</p>
                    <div className="w-24 bg-gray-200 rounded-full h-2 mt-1">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                        style={{ width: `${performance}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Actividad Semanal</h3>
          
          <div className="space-y-4">
            {['Lun', 'Mar', 'Mié', 'Jue', 'Vie'].map((day, index) => {
              const activity = [65, 78, 82, 90, 75][index];
              return (
                <div key={day} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">{day}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full"
                        style={{ width: `${activity}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 w-8">{activity}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );

  // Función para renderizar vista actual
  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'students':
        return <StudentsManagement />;
      case 'users':
        return <UsersManagement />;
      case 'assignments':
        return <AssignmentsManagement />;
      case 'analytics':
        return <AnalyticsView />;
      case 'grades':
        return (
          <div className="p-6 bg-gray-50 min-h-screen">
            <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl p-8 text-white mb-6">
              <h1 className="text-3xl font-bold mb-2 flex items-center">
                <Award className="w-8 h-8 mr-3" />
                Sistema de Calificaciones
              </h1>
              <p className="text-orange-100">Gestión avanzada de calificaciones y promedios automáticos</p>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center border border-gray-100">
              <Award className="w-16 h-16 text-orange-600 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-gray-900 mb-2">Módulo Avanzado Disponible</h2>
              <p className="text-gray-600 mb-4">Sistema completo de calificaciones con:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                <div className="flex items-center space-x-2 text-left">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Calificación por competencias</span>
                </div>
                <div className="flex items-center space-x-2 text-left">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Promedios ponderados</span>
                </div>
                <div className="flex items-center space-x-2 text-left">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Boletas automáticas</span>
                </div>
                <div className="flex items-center space-x-2 text-left">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Reportes para padres</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 'documents':
        return (
          <div className="p-6 bg-gray-50 min-h-screen">
            <div className="bg-gradient-to-r from-gray-600 to-gray-800 rounded-2xl p-8 text-white mb-6">
              <h1 className="text-3xl font-bold mb-2 flex items-center">
                <FileText className="w-8 h-8 mr-3" />
                Gestión Documental
              </h1>
              <p className="text-gray-200">Expedientes digitales y gestión de documentos</p>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center border border-gray-100">
              <FileText className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-gray-900 mb-2">Módulo en Desarrollo</h2>
              <p className="text-gray-600">Sistema completo de gestión documental próximamente</p>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="p-6 bg-gray-50 min-h-screen">
            <div className="bg-gradient-to-r from-gray-600 to-blue-600 rounded-2xl p-8 text-white mb-6">
              <h1 className="text-3xl font-bold mb-2 flex items-center">
                <Settings className="w-8 h-8 mr-3" />
                Configuración del Sistema
              </h1>
              <p className="text-gray-200">Personalización y configuración avanzada</p>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center border border-gray-100">
              <Settings className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-gray-900 mb-2">Panel de Configuración</h2>
              <p className="text-gray-600">Configuración del sistema en desarrollo</p>
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  // Render principal
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          {renderCurrentView()}
        </main>
      </div>
    </div>
  );
};

export default AcademiSaaS;