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

// Función para validar datos de tarea
const validateAssignmentData = (data: any) => {
  const errors: string[] = [];
  
  if (!data.title || typeof data.title !== 'string' || data.title.trim().length < 3) {
    errors.push('El título es requerido y debe tener al menos 3 caracteres');
  }
  
  if (!data.subject || typeof data.subject !== 'string') {
    errors.push('La materia es requerida');
  }
  
  if (!data.group_name || typeof data.group_name !== 'string') {
    errors.push('El grupo es requerido');
  }
  
  if (!data.due_date || typeof data.due_date !== 'string') {
    errors.push('La fecha de vencimiento es requerida');
  } else {
    const dueDate = new Date(data.due_date);
    if (isNaN(dueDate.getTime())) {
      errors.push('La fecha de vencimiento debe ser válida');
    }
  }
  
  if (!data.teacher || typeof data.teacher !== 'string') {
    errors.push('El profesor es requerido');
  }
  
  if (!data.type || !['HOMEWORK', 'PROJECT', 'QUIZ', 'ESSAY'].includes(data.type)) {
    errors.push('El tipo de tarea debe ser: HOMEWORK, PROJECT, QUIZ o ESSAY');
  }
  
  if (data.total_students !== undefined && (typeof data.total_students !== 'number' || data.total_students < 1)) {
    errors.push('El total de estudiantes debe ser un número mayor a 0');
  }
  
  return errors;
};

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
    const assignmentId = url.searchParams.get('id');
    const group = url.searchParams.get('group');

    switch (req.method) {
      case 'GET':
        if (assignmentId) {
          // Obtener tarea específica
          const { data: assignment, error } = await supabase
            .from('assignments')
            .select('*')
            .eq('id', assignmentId)
            .single();

          if (error) {
            return handleError(error, 'GET assignment by ID');
          }

          if (!assignment) {
            return new Response(JSON.stringify({ 
              success: false, 
              error: 'Tarea no encontrada' 
            }), {
              status: 404,
              headers: corsHeaders,
            });
          }

          return new Response(JSON.stringify({ 
            success: true, 
            data: assignment 
          }), {
            status: 200,
            headers: corsHeaders,
          });
        } else if (group) {
          // Obtener tareas por grupo
          const { data: assignments, error } = await supabase
            .from('assignments')
            .select('*')
            .eq('group_name', group)
            .order('due_date', { ascending: true });

          if (error) {
            return handleError(error, 'GET assignments by group');
          }

          return new Response(JSON.stringify({ 
            success: true, 
            data: assignments || [] 
          }), {
            status: 200,
            headers: corsHeaders,
          });
        } else {
          // Obtener todas las tareas
          const { data: assignments, error } = await supabase
            .from('assignments')
            .select('*')
            .order('created_at', { ascending: false });

          if (error) {
            return handleError(error, 'GET assignments');
          }

          return new Response(JSON.stringify({ 
            success: true, 
            data: assignments || [] 
          }), {
            status: 200,
            headers: corsHeaders,
          });
        }

      case 'POST':
        // Crear nueva tarea
        const newAssignmentData = await req.json();
        
        // Validar datos
        const createErrors = validateAssignmentData(newAssignmentData);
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

        const assignmentToCreate = {
          title: newAssignmentData.title.trim(),
          subject: newAssignmentData.subject,
          group_name: newAssignmentData.group_name,
          due_date: newAssignmentData.due_date,
          submissions: newAssignmentData.submissions || 0,
          total_students: newAssignmentData.total_students,
          status: newAssignmentData.status || 'active',
          teacher: newAssignmentData.teacher,
          type: newAssignmentData.type,
        };

        const { data: newAssignment, error: createError } = await supabase
          .from('assignments')
          .insert([assignmentToCreate])
          .select()
          .single();

        if (createError) {
          return handleError(createError, 'POST assignment');
        }

        return new Response(JSON.stringify({ 
          success: true, 
          data: newAssignment,
          message: 'Tarea creada exitosamente'
        }), {
          status: 201,
          headers: corsHeaders,
        });

      case 'PUT':
        // Actualizar tarea existente
        if (!assignmentId) {
          return new Response(JSON.stringify({ 
            success: false, 
            error: 'ID de tarea requerido para actualización' 
          }), {
            status: 400,
            headers: corsHeaders,
          });
        }

        const updateData = await req.json();
        
        // Validar datos de actualización (validación parcial)
        const updateErrors: string[] = [];
        
        if (updateData.title !== undefined && (!updateData.title || updateData.title.trim().length < 3)) {
          updateErrors.push('El título debe tener al menos 3 caracteres');
        }
        
        if (updateData.due_date !== undefined && isNaN(new Date(updateData.due_date).getTime())) {
          updateErrors.push('La fecha de vencimiento debe ser válida');
        }
        
        if (updateData.type !== undefined && !['HOMEWORK', 'PROJECT', 'QUIZ', 'ESSAY'].includes(updateData.type)) {
          updateErrors.push('El tipo de tarea debe ser: HOMEWORK, PROJECT, QUIZ o ESSAY');
        }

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

        const assignmentToUpdate = {
          ...updateData,
          updated_at: new Date().toISOString(),
        };

        const { data: updatedAssignment, error: updateError } = await supabase
          .from('assignments')
          .update(assignmentToUpdate)
          .eq('id', assignmentId)
          .select()
          .single();

        if (updateError) {
          return handleError(updateError, 'PUT assignment');
        }

        if (!updatedAssignment) {
          return new Response(JSON.stringify({ 
            success: false, 
            error: 'Tarea no encontrada' 
          }), {
            status: 404,
            headers: corsHeaders,
          });
        }

        return new Response(JSON.stringify({ 
          success: true, 
          data: updatedAssignment,
          message: 'Tarea actualizada exitosamente'
        }), {
          status: 200,
          headers: corsHeaders,
        });

      case 'DELETE':
        // Eliminar tarea
        if (!assignmentId) {
          return new Response(JSON.stringify({ 
            success: false, 
            error: 'ID de tarea requerido para eliminación' 
          }), {
            status: 400,
            headers: corsHeaders,
          });
        }

        const { error: deleteError } = await supabase
          .from('assignments')
          .delete()
          .eq('id', assignmentId);

        if (deleteError) {
          return handleError(deleteError, 'DELETE assignment');
        }

        return new Response(JSON.stringify({ 
          success: true,
          message: 'Tarea eliminada exitosamente'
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
    console.error('Error general en assignments API:', error);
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
  path: "/api/assignments"
};