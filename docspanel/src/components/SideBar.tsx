'use client'
import { HiQrcode } from "react-icons/hi"
import { FaAddressBook, FaFileMedical } from "react-icons/fa"
import { LinkButton } from "."
import { usePathname } from "next/navigation"

const SideBar = () => {
  const withPath = usePathname()
  const patients = withPath.includes('/patients')
  const settings = withPath.includes('/settings')
  const attend = !(patients || settings)
  return (
    <div className={`${settings ? "hidden" : "hidden sm:flex flex-col"}  px-2 py-4 border-r border-light-30 h-full`}>

      <div className="flex flex-col gap-y-2">
        <LinkButton link="/" color={attend ? "primary" : "outline"} size="big" lIcon={<HiQrcode size={18} />} text="Atender paciente" />
        <LinkButton link="/patients" color={patients ? "primary" : "outline"} size="big" lIcon={<FaAddressBook size={18} />} text="Mis pacientes" />
        <LinkButton link="https://prescripcion-receta.minsal.cl/auth/login" newWindow color={settings ? "primary" : "outline"} size="big" lIcon={<FaFileMedical size={18} />} text="Recetas médicas" />
      </div>

      {/* <div className="hidden xl:flex flex-col gap-y-2 ">
        <LinkButton link="/attend" color="primary" size="mid" lIcon={<HiQrcode size={18} />} text="Atender paciente" />
        <LinkButton link="/patients" color="primary" size="mid" lIcon={<FaAddressBook size={18} />} text="Pacientes atendidos" />
        <LinkButton link="https://www.google.cl" newWindow color="primary" size="mid" lIcon={<FaRedoAlt size={18} />} text="Solicitudes de renovaci&oacute;n" />
      </div> */}

    </div>
  )
}

export default SideBar