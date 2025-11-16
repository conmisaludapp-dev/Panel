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
