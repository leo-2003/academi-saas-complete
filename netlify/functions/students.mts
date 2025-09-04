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

// Función para validar datos de estudiante
const validateStudentData = (data: any) => {
  const errors: string[] = [];
  
  if (!data.name || typeof data.name !== 'string' || data.name.trim().length < 2) {
    errors.push('El nombre es requerido y debe tener al menos 2 caracteres');
  }
  
  if (!data.matricula || typeof data.matricula !== 'string' || data.matricula.trim().length < 3) {
    errors.push('La matrícula es requerida y debe tener al menos 3 caracteres');
  }
  
  if (!data.group_name || typeof data.group_name !== 'string') {
    errors.push('El grupo es requerido');
  }
  
  if (data.average !== undefined && (typeof data.average !== 'number' || data.average < 0 || data.average > 10)) {
    errors.push('El promedio debe ser un número entre 0 y 10');
  }
  
  return errors;
};

// Función para manejar errores
const handleError = (error: any, context: string) => {
  console.error(`Error en ${context}:`, error);
  
  if (error?.code === '23505') {
    return {
      statusCode: 409,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
      body: JSON.stringify({ 
        success: false, 
        error: 'Ya existe un estudiante con esa matrícula' 
      }),
    };
  }
  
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

export default async (req: Request, context: Context) => {
  // Headers CORS
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Content-Type': 'application/json',
  };

  // Manejar preflight OPTIONS
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const url = new URL(req.url);
    const studentId = url.searchParams.get('id');

    switch (req.method) {
      case 'GET':
        if (studentId) {
          // Obtener estudiante específico
          const { data: student, error } = await supabase
            .from('students')
            .select('*')
            .eq('id', studentId)
            .single();

          if (error) {
            return handleError(error, 'GET student by ID');
          }

          if (!student) {
            return new Response(JSON.stringify({ 
              success: false, 
              error: 'Estudiante no encontrado' 
            }), {
              status: 404,
              headers: corsHeaders,
            });
          }

          return new Response(JSON.stringify({ 
            success: true, 
            data: student 
          }), {
            status: 200,
            headers: corsHeaders,
          });
        } else {
          // Obtener todos los estudiantes
          const { data: students, error } = await supabase
            .from('students')
            .select('*')
            .order('created_at', { ascending: false });

          if (error) {
            return handleError(error, 'GET students');
          }

          return new Response(JSON.stringify({ 
            success: true, 
            data: students || [] 
          }), {
            status: 200,
            headers: corsHeaders,
          });
        }

      case 'POST':
        // Crear nuevo estudiante
        const newStudentData = await req.json();
        
        // Validar datos
        const createErrors = validateStudentData(newStudentData);
        if (createErrors.length > 0) {
          return new Response(JSON.stringify({ 
            success: false, 
            error: 'Datos inválidos',
            details: createErrors 
          }), {
            status: 400,
            headers: corsHeaders,
          });
        }

        const studentToCreate = {
          name: newStudentData.name.trim(),
          matricula: newStudentData.matricula.trim(),
          group_name: newStudentData.group_name,
          average: newStudentData.average || 0,
          status: newStudentData.status || 'active',
          trend: newStudentData.trend || 'stable',
        };

        const { data: newStudent, error: createError } = await supabase
          .from('students')
          .insert([studentToCreate])
          .select()
          .single();

        if (createError) {
          return handleError(createError, 'POST student');
        }

        return new Response(JSON.stringify({ 
          success: true, 
          data: newStudent,
          message: 'Estudiante creado exitosamente'
        }), {
          status: 201,
          headers: corsHeaders,
        });

      case 'PUT':
        // Actualizar estudiante existente
        if (!studentId) {
          return new Response(JSON.stringify({ 
            success: false, 
            error: 'ID de estudiante requerido para actualización' 
          }), {
            status: 400,
            headers: corsHeaders,
          });
        }

        const updateData = await req.json();
        
        // Validar datos de actualización
        const updateErrors = validateStudentData(updateData);
        if (updateErrors.length > 0) {
          return new Response(JSON.stringify({ 
            success: false, 
            error: 'Datos inválidos',
            details: updateErrors 
          }), {
            status: 400,
            headers: corsHeaders,
          });
        }

        const studentToUpdate = {
          ...updateData,
          updated_at: new Date().toISOString(),
        };

        const { data: updatedStudent, error: updateError } = await supabase
          .from('students')
          .update(studentToUpdate)
          .eq('id', studentId)
          .select()
          .single();

        if (updateError) {
          return handleError(updateError, 'PUT student');
        }

        if (!updatedStudent) {
          return new Response(JSON.stringify({ 
            success: false, 
            error: 'Estudiante no encontrado' 
          }), {
            status: 404,
            headers: corsHeaders,
          });
        }

        return new Response(JSON.stringify({ 
          success: true, 
          data: updatedStudent,
          message: 'Estudiante actualizado exitosamente'
        }), {
          status: 200,
          headers: corsHeaders,
        });

      case 'DELETE':
        // Eliminar estudiante
        if (!studentId) {
          return new Response(JSON.stringify({ 
            success: false, 
            error: 'ID de estudiante requerido para eliminación' 
          }), {
            status: 400,
            headers: corsHeaders,
          });
        }

        const { error: deleteError } = await supabase
          .from('students')
          .delete()
          .eq('id', studentId);

        if (deleteError) {
          return handleError(deleteError, 'DELETE student');
        }

        return new Response(JSON.stringify({ 
          success: true,
          message: 'Estudiante eliminado exitosamente'
        }), {
          status: 200,
          headers: corsHeaders,
        });

      default:
        return new Response(JSON.stringify({ 
          success: false, 
          error: 'Método no permitido' 
        }), {
          status: 405,
          headers: corsHeaders,
        });
    }
  } catch (error) {
    console.error('Error general en students API:', error);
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
  path: "/api/students"
};