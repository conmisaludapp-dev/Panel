import NextAuth from 'next-auth';

export default (req, res) => {
  // Si USE_AUTH es 'false', omitimos autenticación (modo local / pruebas)
  if (process.env.USE_AUTH === 'false') {
    return res.status(200).json({ message: 'Autenticación omitida en entorno de prueba' });
  }

  // Configuración de NextAuth SIN Google ni otros proveedores por ahora
  return NextAuth(req, res, {
    providers: [],
    secret: process.env.NEXTAUTH_SECRET,
  });
};
# 1. Añadimos todos los cambios (incluido el borrado del json)
git add -u
git add docspanel/.env.local .gitignore || true   # si .env.local no existe, no pasa nada

# 2. Reemplazamos el ÚLTIMO commit por uno corregido (sin secretos)
git commit --amend --no-edit

# 3. Enviamos al repo
git push
