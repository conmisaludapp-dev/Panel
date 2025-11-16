import { getServerSession } from "next-auth";
import { options } from "../api/auth/[...nextauth]/options";
import { prisma } from "@/client";
import axios from "axios";
import UserEditModal from "@/components/UserEditModal";

const UserAdminPanel = async () => {
  const session = await getServerSession(options);

  const user = await prisma.user.findUnique({
    where: {
      id: session?.user?.id,
    },
  });

  const users = await prisma.user.findMany({
    where: {
      doctor: { NOT: undefined }
    },
    include: {
      doctor: true,
    },
  });

  const toggleVerified = async (id: string | undefined, value: boolean) => {
    if (id) {
      var result = await prisma.doctor.update({
        where: { id: id },
        data: {
          verified: value,
        },
      });
    }
  };
  if (user?.role !== 'ADMIN') return null;
  let showModal = false;
  return (
    <div className="bg-gray-100 min-h-screen flex justify-center items-center w-full">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full h-full flex flex-col gap-y-6">
        <h1 className="text-2xl font-semibold">Panel de Administración de Usuarios</h1>

        <div className="flex justify-start items-centerw-full">
          <input
            type="text"
            placeholder="Buscar usuario..."
            className="border rounded-l-lg py-2 px-3 w-full"
          />
          <button className="border border-primary-50 bg-primary-50 hover:bg-primary-70 text-white py-2 px-4 rounded-r-lg">
            Buscar
          </button>
        </div>
        <table className="w-full shadow-lg">
          <thead className="border-b">
            <tr>
              <th className="text-center border-r">Nombre</th>
              <th className="text-center border-r">Rol</th>
              <th className="text-center border-r">Tipo de usuario</th>
              <th className="text-center border-r">RUT</th>
              <th className="text-center border-r">Email</th>
              <th className="text-center border-r">Teléfono</th>
              <th className="text-center border-r">Médico Verificado</th>
              <th className="text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-light-50 hover:font-semibold text-sm">
                <td className="py-3 px-1 border-r text-center">{user.name}</td>
                <td className="py-3 px-1 border-r text-center">{user.role}</td>
                <td className="py-3 px-1 border-r text-center">{user.doctor ? "Médico" : "Paciente"}</td>
                <td className="py-3 px-1 border-r text-center">{user.rut}</td>
                <td className="py-3 px-1 border-r text-center">{user.email}</td>
                <td className="py-3 px-1 border-r text-center">{user.cellphone}</td>
                <td className="py-3 px-1 border-r text-center">
                  {user.doctor && (
                    <label className="inline-flex items-center" htmlFor={`verified-${user.name}`}>
                      <span className={`${user.doctor?.verified ? 'text-green-500' : 'text-red-500'} ml-2 font-semibold`}>{user.doctor?.verified ? "Activo" : "Por Activar"}</span>
                    </label>
                  )}
                </td>
                <td className="text-center">
                  <div className="flex justify-center items-center gap-2">
                    <UserEditModal /*
                                // @ts-ignore */
                      user={user} ></UserEditModal>


                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-4 flex justify-end">
          <button className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg">
            Añadir usuario
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserAdminPanel;

