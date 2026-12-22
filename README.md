# Primera Comunión 2027 — aplicación inicial

Este repositorio es el punto de partida editable de la web y portal privado.

## Incluye
- Página pública con identidad visual crema/naranja/rojo.
- Acceso privado con Supabase Auth.
- Portal familiar inicial.
- Esquema SQL inicial para perfiles, alumnos, vínculos familiares, asistencia, evaluaciones, sesiones, comunicados y galería.
- Políticas RLS iniciales para separar datos familiares y del equipo.

## Requisitos
- Node.js 20 o superior
- Proyecto Supabase
- Cuenta de despliegue (por ejemplo Vercel)

## Ejecutar localmente
1. Instala dependencias: `npm install`
2. Copia `.env.example` a `.env.local`.
3. Completa `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Ejecuta el SQL de `supabase/schema.sql` en el editor SQL de Supabase, después de revisión técnica.
5. Inicia: `npm run dev`
6. Abre `http://localhost:3000`.

## Importante antes de usar con familias reales
Este es un scaffold funcional de frontend y autenticación, no una plataforma ya desplegada ni lista para operar con menores. El panel de coordinación, formularios CRUD, invitaciones de cuentas, políticas de Storage, consentimiento de imágenes, recuperación de contraseña, registros de auditoría y pruebas de seguridad aún deben implementarse y validarse. No introduzcas datos reales de niños hasta completar esas tareas y revisar las políticas con una persona técnica responsable.

## Roles
`parent`, `catechist`, `coordinator`, `admin`.
Los roles se asignan desde un entorno administrativo confiable. Nunca permitas que un usuario se otorgue permisos a sí mismo.
