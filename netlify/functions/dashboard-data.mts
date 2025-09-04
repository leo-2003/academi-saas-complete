import type { Context, Config } from "@netlify/functions";
import { createClient } from '@supabase/supabase-js';

// Configuración de Supabase
const supabaseUrl = Netlify.env.get('NEXT_PUBLIC_SUPABASE_URL')!;
const supabaseServiceKey = Netlify.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
  db: {
    schema: 'public',
  },
});

// Función para manejar errores
const handleError = (error: any, context: string) => {
  console.error(`Error en ${context}:`, error);
  
  return {
    statusCode: 500,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
    body: JSON.stringify({ 
      success: false, 
      error: error?.message || 'Error interno del servidor' 
    }),
  };
};

// Función para calcular estadísticas del dashboard
const calculateDashboardStats = async () => {
  try {
    // Obtener conteos básicos en paralelo
    const [studentsResult, usersResult, assignmentsResult] = await Promise.all([
      supabase.from('students').select('id, average, group_name, trend', { count: 'exact' }),
      supabase.from('users').select('id, role', { count: 'exact' }),
      supabase.from('assignments').select('id, status, submissions, total_students', { count: 'exact' })
    ]);

    // Verificar errores
    if (studentsResult.error) throw studentsResult.error;
    if (usersResult.error) throw usersResult.error;
    if (assignmentsResult.error) throw assignmentsResult.error;

    // Calcular estadísticas de estudiantes
    const students = studentsResult.data || [];
    const totalStudents = studentsResult.count || 0;
    
    const averageGrade = students.length > 0 
      ? students.reduce((sum, student) => sum + (student.average || 0), 0) / students.length
      : 0;

    const trendingUp = students.filter(s => s.trend === 'up').length;
    const trendingDown = students.filter(s => s.trend === 'down').length;

    // Agrupar por grupos
    const groupStats = students.reduce((acc, student) => {
      if (!acc[student.group_name]) {
        acc[student.group_name] = {
          count: 0,
          totalAverage: 0
        };
      }
      acc[student.group_name].count++;
      acc[student.group_name].totalAverage += student.average || 0;
      return acc;
    }, {} as Record<string, { count: number; totalAverage: number }>);

    const groupPerformance = Object.entries(groupStats).map(([group, stats]) => ({
      group,
      students: stats.count,
      average: stats.count > 0 ? stats.totalAverage / stats.count : 0
    }));

    // Calcular estadísticas de usuarios
    const users = usersResult.data || [];
    const totalUsers = usersResult.count || 0;
    
    const usersByRole = users.reduce((acc, user) => {
      acc[user.role] = (acc[user.role] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Calcular estadísticas de tareas
    const assignments = assignmentsResult.data || [];
    const totalAssignments = assignmentsResult.count || 0;
    
    const activeAssignments = assignments.filter(a => a.status === 'active').length;
    const completedAssignments = assignments.filter(a => a.status === 'completed').length;
    const overdueAssignments = assignments.filter(a => a.status === 'overdue').length;

    // Calcular tasa de entrega promedio
    const totalSubmissions = assignments.reduce((sum, a) => sum + (a.submissions || 0), 0);
    const totalPossibleSubmissions = assignments.reduce((sum, a) => sum + (a.total_students || 0), 0);
    const submissionRate = totalPossibleSubmissions > 0 
      ? (totalSubmissions / totalPossibleSubmissions) * 100 
      : 0;

    // Calcular actividad semanal simulada (por ahora)
    const weeklyActivity = [
      { day: 'Lun', activity: 65 },
      { day: 'Mar', activity: 78 },
      { day: 'Mié', activity: 82 },
      { day: 'Jue', activity: 90 },
      { day: 'Vie', activity: 75 }
    ];

    return {
      success: true,
      data: {
        // Estadísticas principales
        totalStudents,
        totalUsers,
        totalTeachers: usersByRole.TEACHER || 0,
        totalCoordinators: usersByRole.COORDINATOR || 0,
        totalDirectors: usersByRole.DIRECTOR || 0,
        totalAdministrative: usersByRole.ADMINISTRATIVE || 0,
        totalAssignments,
        activeAssignments,
        completedAssignments,
        overdueAssignments,
        
        // Métricas de rendimiento
        averageGrade: Math.round(averageGrade * 10) / 10,
        submissionRate: Math.round(submissionRate * 10) / 10,
        attendanceRate: 94.5, // Valor simulado
        
        // Tendencias
        studentsWithUpTrend: trendingUp,
        studentsWithDownTrend: trendingDown,
        
        // Datos por grupo
        groupPerformance,
        
        // Actividad semanal
        weeklyActivity,
        
        // Métricas adicionales
        metrics: {
          studentGrowth: '+12%', // Simulado
          teacherGrowth: '+3%',  // Simulado
          gradeImprovement: '+0.2', // Simulado
          assignmentCompletion: `${Math.round(submissionRate)}%`
        },
        
        // Timestamp
        lastUpdated: new Date().toISOString()
      }
    };
  } catch (error) {
    throw error;
  }
};

// Función para obtener actividad reciente
const getRecentActivity = async () => {
  try {
    // Obtener las últimas 10 tareas creadas
    const { data: recentAssignments, error: assignmentsError } = await supabase
      .from('assignments')
      .select('title, teacher, created_at')
      .order('created_at', { ascending: false })
      .limit(5);

    if (assignmentsError) throw assignmentsError;

    // Obtener los últimos 5 estudiantes registrados
    const { data: recentStudents, error: studentsError } = await supabase
      .from('students')
      .select('name, created_at')
      .order('created_at', { ascending: false })
      .limit(3);

    if (studentsError) throw studentsError;

    // Crear actividad simulada combinando datos reales
    const activity = [];
    
    // Agregar actividad de tareas
    (recentAssignments || []).forEach((assignment, index) => {
      activity.push({
        id: `assignment-${index}`,
        type: 'assignment_created',
        message: `Nueva tarea creada: ${assignment.title}`,
        time: getTimeAgo(assignment.created_at),
        icon: 'BookOpen',
        color: 'text-blue-600',
        user: assignment.teacher
      });
    });

    // Agregar actividad de estudiantes
    (recentStudents || []).forEach((student, index) => {
      activity.push({
        id: `student-${index}`,
        type: 'student_registered',
        message: `Nuevo estudiante registrado: ${student.name}`,
        time: getTimeAgo(student.created_at),
        icon: 'User',
        color: 'text-green-600',
        user: 'Sistema'
      });
    });

    // Ordenar por tiempo (más reciente primero)
    activity.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());

    return activity.slice(0, 10); // Máximo 10 elementos
  } catch (error) {
    console.error('Error al obtener actividad reciente:', error);
    return [];
  }
};

// Función auxiliar para calcular tiempo transcurrido
const getTimeAgo = (dateString: string): string => {
  const now = new Date();
  const date = new Date(dateString);
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
  
  if (diffInMinutes < 60) return `${diffInMinutes} min`;
  if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} horas`;
  return `${Math.floor(diffInMinutes / 1440)} días`;
};

export default async (req: Request, context: Context) => {
  // Headers CORS
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Content-Type': 'application/json',
  };

  // Manejar preflight OPTIONS
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  // Solo permitir GET
  if (req.method !== 'GET') {
    return new Response(JSON.stringify({ 
      success: false, 
      error: 'Método no permitido' 
    }), {
      status: 405,
      headers: corsHeaders,
    });
  }

  try {
    const url = new URL(req.url);
    const type = url.searchParams.get('type');

    switch (type) {
      case 'activity':
        // Obtener solo actividad reciente
        const activity = await getRecentActivity();
        
        return new Response(JSON.stringify({ 
          success: true, 
          data: activity 
        }), {
          status: 200,
          headers: corsHeaders,
        });

      case 'stats':
        // Obtener solo estadísticas
        const statsResult = await calculateDashboardStats();
        
        return new Response(JSON.stringify({ 
          success: true, 
          data: statsResult.data 
        }), {
          status: 200,
          headers: corsHeaders,
        });

      default:
        // Obtener datos completos del dashboard
        const [statsResult, activity] = await Promise.all([
          calculateDashboardStats(),
          getRecentActivity()
        ]);

        if (!statsResult.success) {
          return new Response(JSON.stringify(statsResult), {
            status: 500,
            headers: corsHeaders,
          });
        }

        return new Response(JSON.stringify({ 
          success: true, 
          data: {
            ...statsResult.data,
            recentActivity: activity
          }
        }), {
          status: 200,
          headers: corsHeaders,
        });
    }
  } catch (error) {
    console.error('Error general en dashboard-data API:', error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: 'Error interno del servidor' 
    }), {
      status: 500,
      headers: corsHeaders,
    });
  }
};

export const config: Config = {
  path: "/api/dashboard-data"
};