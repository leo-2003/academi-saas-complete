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

// Función para validar datos de usuario
const validateUserData = (data: any) => {
  const errors: string[] = [];
  
  if (!data.name || typeof data.name !== 'string' || data.name.trim().length < 2) {
    errors.push('El nombre es requerido y debe tener al menos 2 caracteres');
  }
  
  if (!data.email || typeof data.email !== 'string' || !isValidEmail(data.email)) {
    errors.push('El email es requerido y debe ser válido');
  }
  
  if (!data.role || !['DIRECTOR', 'COORDINATOR', 'TEACHER', 'ADMINISTRATIVE'].includes(data.role)) {
    errors.push('El rol debe ser: DIRECTOR, COORDINATOR, TEACHER o ADMINISTRATIVE');
  }
  
  return errors;
};

// Función para validar email
const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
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
        error: 'Ya existe un usuario con ese email' 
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
    const userId = url.searchParams.get('id');
    const email = url.searchParams.get('email');
    const role = url.searchParams.get('role');

    switch (req.method) {
      case 'GET':
        if (userId) {
          // Obtener usuario específico por ID
          const { data: user, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', userId)
            .single();

          if (error) {
            return handleError(error, 'GET user by ID');
          }

          if (!user) {
            return new Response(JSON.stringify({ 
              success: false, 
              error: 'Usuario no encontrado' 
            }), {
              status: 404,
              headers: corsHeaders,
            });
          }

          return new Response(JSON.stringify({ 
            success: true, 
            data: user 
          }), {
            status: 200,
            headers: corsHeaders,
          });
        } else if (email) {
          // Obtener usuario por email
          const { data: user, error } = await supabase
            .from('users')
            .select('*')
            .eq('email', email)
            .single();

          if (error) {
            return handleError(error, 'GET user by email');
          }

          if (!user) {
            return new Response(JSON.stringify({ 
              success: false, 
              error: 'Usuario no encontrado' 
            }), {
              status: 404,
              headers: corsHeaders,
            });
          }

          return new Response(JSON.stringify({ 
            success: true, 
            data: user 
          }), {
            status: 200,
            headers: corsHeaders,
          });
        } else if (role) {
          // Obtener usuarios por rol
          const { data: users, error } = await supabase
            .from('users')
            .select('*')
            .eq('role', role)
            .order('name', { ascending: true });

          if (error) {
            return handleError(error, 'GET users by role');
          }

          return new Response(JSON.stringify({ 
            success: true, 
            data: users || [] 
          }), {
            status: 200,
            headers: corsHeaders,
          });
        } else {
          // Obtener todos los usuarios
          const { data: users, error } = await supabase
            .from('users')
            .select('*')
            .order('created_at', { ascending: false });

          if (error) {
            return handleError(error, 'GET users');
          }

          return new Response(JSON.stringify({ 
            success: true, 
            data: users || [] 
          }), {
            status: 200,
            headers: corsHeaders,
          });
        }

      case 'POST':
        // Crear nuevo usuario
        const newUserData = await req.json();
        
        // Validar datos
        const createErrors = validateUserData(newUserData);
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

        // Generar avatar basado en el rol
        const getAvatarByRole = (role: string) => {
          switch (role) {
            case 'DIRECTOR': return '👩‍💼';
            case 'COORDINATOR': return '👨‍🏫';
            case 'TEACHER': return '👩‍🏫';
            case 'ADMINISTRATIVE': return '👨‍💼';
            default: return '👤';
          }
        };

        const userToCreate = {
          name: newUserData.name.trim(),
          email: newUserData.email.toLowerCase().trim(),
          role: newUserData.role,
          avatar: newUserData.avatar || getAvatarByRole(newUserData.role),
          status: newUserData.status || 'active',
          last_login: new Date().toISOString(),
        };

        const { data: newUser, error: createError } = await supabase
          .from('users')
          .insert([userToCreate])
          .select()
          .single();

        if (createError) {
          return handleError(createError, 'POST user');
        }

        return new Response(JSON.stringify({ 
          success: true, 
          data: newUser,
          message: 'Usuario creado exitosamente'
        }), {
          status: 201,
          headers: corsHeaders,
        });

      case 'PUT':
        // Actualizar usuario existente
        if (!userId) {
          return new Response(JSON.stringify({ 
            success: false, 
            error: 'ID de usuario requerido para actualización' 
          }), {
            status: 400,
            headers: corsHeaders,
          });
        }

        const updateData = await req.json();
        
        // Validar datos de actualización (validación parcial)
        const updateErrors: string[] = [];
        
        if (updateData.name !== undefined && (!updateData.name || updateData.name.trim().length < 2)) {
          updateErrors.push('El nombre debe tener al menos 2 caracteres');
        }
        
        if (updateData.email !== undefined && !isValidEmail(updateData.email)) {
          updateErrors.push('El email debe ser válido');
        }
        
        if (updateData.role !== undefined && !['DIRECTOR', 'COORDINATOR', 'TEACHER', 'ADMINISTRATIVE'].includes(updateData.role)) {
          updateErrors.push('El rol debe ser válido');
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

        const userToUpdate = {
          ...updateData,
          updated_at: new Date().toISOString(),
        };

        // Si se actualiza el email, normalizarlo
        if (userToUpdate.email) {
          userToUpdate.email = userToUpdate.email.toLowerCase().trim();
        }

        const { data: updatedUser, error: updateError } = await supabase
          .from('users')
          .update(userToUpdate)
          .eq('id', userId)
          .select()
          .single();

        if (updateError) {
          return handleError(updateError, 'PUT user');
        }

        if (!updatedUser) {
          return new Response(JSON.stringify({ 
            success: false, 
            error: 'Usuario no encontrado' 
          }), {
            status: 404,
            headers: corsHeaders,
          });
        }

        return new Response(JSON.stringify({ 
          success: true, 
          data: updatedUser,
          message: 'Usuario actualizado exitosamente'
        }), {
          status: 200,
          headers: corsHeaders,
        });

      case 'DELETE':
        // Eliminar usuario
        if (!userId) {
          return new Response(JSON.stringify({ 
            success: false, 
            error: 'ID de usuario requerido para eliminación' 
          }), {
            status: 400,
            headers: corsHeaders,
          });
        }

        const { error: deleteError } = await supabase
          .from('users')
          .delete()
          .eq('id', userId);

        if (deleteError) {
          return handleError(deleteError, 'DELETE user');
        }

        return new Response(JSON.stringify({ 
          success: true,
          message: 'Usuario eliminado exitosamente'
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
    console.error('Error general en users API:', error);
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
  path: "/api/users"
};