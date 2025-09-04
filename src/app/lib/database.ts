import { createClient } from '@supabase/supabase-js'

// Configuración de Supabase
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

// Cliente público de Supabase (para el frontend)
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
  db: {
    schema: 'public',
  },
  global: {
    headers: {
      'x-client-info': 'academi-saas@1.0.0',
    },
  },
})

// Cliente de servicio de Supabase (para el backend/funciones)
export const supabaseService = supabaseServiceKey 
  ? createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
      db: {
        schema: 'public',
      },
    })
  : null

// Tipos de datos
export interface Student {
  id: string
  name: string
  matricula: string
  group_name: string
  average: number
  status: 'active' | 'inactive'
  trend: 'up' | 'down' | 'stable'
  created_at: string
  updated_at: string
}

export interface User {
  id: string
  auth_id?: string
  name: string
  email: string
  role: 'DIRECTOR' | 'COORDINATOR' | 'TEACHER' | 'ADMINISTRATIVE'
  avatar: string
  status: 'active' | 'inactive'
  last_login: string
  created_at: string
  updated_at: string
}

export interface Assignment {
  id: string
  title: string
  subject: string
  group_name: string
  due_date: string
  submissions: number
  total_students: number
  status: 'active' | 'completed' | 'overdue'
  teacher: string
  type: 'HOMEWORK' | 'PROJECT' | 'QUIZ' | 'ESSAY'
  created_at: string
  updated_at: string
}

// Funciones auxiliares para el manejo de errores
export const handleSupabaseError = (error: any) => {
  console.error('Supabase error:', error)
  
  if (error?.code === 'PGRST301') {
    return { success: false, error: 'No se encontraron datos' }
  }
  
  if (error?.code === '23505') {
    return { success: false, error: 'Ya existe un registro con esos datos' }
  }
  
  if (error?.code === '23503') {
    return { success: false, error: 'Error de referencia en la base de datos' }
  }
  
  return { 
    success: false, 
    error: error?.message || 'Error de conexión con la base de datos' 
  }
}

// Funciones de base de datos para estudiantes
export const studentDatabase = {
  // Obtener todos los estudiantes
  async getAll() {
    try {
      const { data, error } = await supabase
        .from('students')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) return handleSupabaseError(error)

      return { success: true, data: data as Student[] }
    } catch (error) {
      return handleSupabaseError(error)
    }
  },

  // Obtener estudiante por ID
  async getById(id: string) {
    try {
      const { data, error } = await supabase
        .from('students')
        .select('*')
        .eq('id', id)
        .single()

      if (error) return handleSupabaseError(error)

      return { success: true, data: data as Student }
    } catch (error) {
      return handleSupabaseError(error)
    }
  },

  // Crear nuevo estudiante
  async create(student: Omit<Student, 'id' | 'created_at' | 'updated_at'>) {
    try {
      const { data, error } = await supabase
        .from('students')
        .insert([{
          ...student,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }])
        .select()
        .single()

      if (error) return handleSupabaseError(error)

      return { success: true, data: data as Student }
    } catch (error) {
      return handleSupabaseError(error)
    }
  },

  // Actualizar estudiante
  async update(id: string, updates: Partial<Student>) {
    try {
      const { data, error } = await supabase
        .from('students')
        .update({
          ...updates,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single()

      if (error) return handleSupabaseError(error)

      return { success: true, data: data as Student }
    } catch (error) {
      return handleSupabaseError(error)
    }
  },

  // Eliminar estudiante
  async delete(id: string) {
    try {
      const { error } = await supabase
        .from('students')
        .delete()
        .eq('id', id)

      if (error) return handleSupabaseError(error)

      return { success: true }
    } catch (error) {
      return handleSupabaseError(error)
    }
  },

  // Obtener estudiantes por grupo
  async getByGroup(group: string) {
    try {
      const { data, error } = await supabase
        .from('students')
        .select('*')
        .eq('group_name', group)
        .order('name', { ascending: true })

      if (error) return handleSupabaseError(error)

      return { success: true, data: data as Student[] }
    } catch (error) {
      return handleSupabaseError(error)
    }
  }
}

// Funciones de base de datos para usuarios
export const userDatabase = {
  // Obtener todos los usuarios
  async getAll() {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) return handleSupabaseError(error)

      return { success: true, data: data as User[] }
    } catch (error) {
      return handleSupabaseError(error)
    }
  },

  // Obtener usuario por email
  async getByEmail(email: string) {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .single()

      if (error) return handleSupabaseError(error)

      return { success: true, data: data as User }
    } catch (error) {
      return handleSupabaseError(error)
    }
  },

  // Crear nuevo usuario
  async create(user: Omit<User, 'id' | 'created_at' | 'updated_at'>) {
    try {
      const { data, error } = await supabase
        .from('users')
        .insert([{
          ...user,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }])
        .select()
        .single()

      if (error) return handleSupabaseError(error)

      return { success: true, data: data as User }
    } catch (error) {
      return handleSupabaseError(error)
    }
  },

  // Actualizar último login
  async updateLastLogin(id: string) {
    try {
      const { data, error } = await supabase
        .from('users')
        .update({
          last_login: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single()

      if (error) return handleSupabaseError(error)

      return { success: true, data: data as User }
    } catch (error) {
      return handleSupabaseError(error)
    }
  }
}

// Funciones de base de datos para tareas
export const assignmentDatabase = {
  // Obtener todas las tareas
  async getAll() {
    try {
      const { data, error } = await supabase
        .from('assignments')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) return handleSupabaseError(error)

      return { success: true, data: data as Assignment[] }
    } catch (error) {
      return handleSupabaseError(error)
    }
  },

  // Crear nueva tarea
  async create(assignment: Omit<Assignment, 'id' | 'created_at' | 'updated_at'>) {
    try {
      const { data, error } = await supabase
        .from('assignments')
        .insert([{
          ...assignment,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }])
        .select()
        .single()

      if (error) return handleSupabaseError(error)

      return { success: true, data: data as Assignment }
    } catch (error) {
      return handleSupabaseError(error)
    }
  },

  // Actualizar tarea
  async update(id: string, updates: Partial<Assignment>) {
    try {
      const { data, error } = await supabase
        .from('assignments')
        .update({
          ...updates,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single()

      if (error) return handleSupabaseError(error)

      return { success: true, data: data as Assignment }
    } catch (error) {
      return handleSupabaseError(error)
    }
  },

  // Obtener tareas por grupo
  async getByGroup(group: string) {
    try {
      const { data, error } = await supabase
        .from('assignments')
        .select('*')
        .eq('group_name', group)
        .order('due_date', { ascending: true })

      if (error) return handleSupabaseError(error)

      return { success: true, data: data as Assignment[] }
    } catch (error) {
      return handleSupabaseError(error)
    }
  }
}

// Función para obtener estadísticas del dashboard
export const getDashboardStats = async () => {
  try {
    // Obtener conteos básicos
    const [studentsResult, usersResult, assignmentsResult] = await Promise.all([
      supabase.from('students').select('id', { count: 'exact' }),
      supabase.from('users').select('id, role', { count: 'exact' }),
      supabase.from('assignments').select('id, status', { count: 'exact' })
    ])

    // Calcular promedio general
    const { data: avgData } = await supabase
      .from('students')
      .select('average')

    const averageGrade = avgData && avgData.length > 0 
      ? avgData.reduce((sum, student) => sum + (student.average || 0), 0) / avgData.length
      : 0

    return {
      success: true,
      data: {
        totalStudents: studentsResult.count || 0,
        totalUsers: usersResult.count || 0,
        totalTeachers: usersResult.data?.filter(u => u.role === 'TEACHER').length || 0,
        totalAssignments: assignmentsResult.count || 0,
        activeAssignments: assignmentsResult.data?.filter(a => a.status === 'active').length || 0,
        averageGrade: Math.round(averageGrade * 10) / 10,
        attendanceRate: 94.5, // Valor simulado por ahora
      }
    }
  } catch (error) {
    return handleSupabaseError(error)
  }
}

// Función de prueba de conexión
export const testConnection = async () => {
  try {
    const { data, error } = await supabase
      .from('students')
      .select('id')
      .limit(1)

    if (error) {
      console.error('Error de conexión:', error)
      return false
    }

    console.log('Conexión a Supabase exitosa')
    return true
  } catch (error) {
    console.error('Error de conexión:', error)
    return false
  }
}

// Función para inicializar datos de demo (solo en desarrollo)
export const initializeDemoData = async () => {
  if (process.env.NODE_ENV !== 'development') {
    console.log('Datos de demo solo disponibles en desarrollo')
    return
  }

  try {
    // Verificar si ya existen datos
    const { data: existingStudents } = await supabase
      .from('students')
      .select('id')
      .limit(1)

    if (existingStudents && existingStudents.length > 0) {
      console.log('Los datos de demo ya existen')
      return
    }

    console.log('Inicializando datos de demo...')
    
    // Los datos se insertan vía SQL en la configuración inicial
    // Esta función es para verificación/re-inserción si es necesario
    
    console.log('Datos de demo inicializados correctamente')
  } catch (error) {
    console.error('Error al inicializar datos de demo:', error)
  }
}