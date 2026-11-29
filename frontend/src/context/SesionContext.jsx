import {createContext,useContext,useState} from 'react'
import {api} from '../api'
const SesionContext=createContext(null)
export const useSesion=()=>useContext(SesionContext)
export function SesionProvider({children}) {
 const [usuario,setUsuario]=useState(null), [token,setToken]=useState(null)
 async function iniciarSesion(email,password){
  const r=await api('/auth/login',{method:'POST',body:{email,password}})
  const u=r.user; setToken(r.accessToken); setUsuario({id:u.id,correo:u.email,nombres:u.displayName,apellidos:'',tipo:({ADMIN:'admin',CLIENTE:'usuario',VENDEDOR:'vendedor'})[u.role]}); return true
 }
 async function registrarUsuario(email,d){const r=await api('/auth/register',{method:'POST',body:{email,password:d.password,displayName:`${d.nombres} ${d.apellidos}`.trim()}});return r.id}
 async function cerrarSesion(){try{await api('/auth/logout',{method:'POST'})}finally{setToken(null);setUsuario(null)}}
 return <SesionContext.Provider value={{usuario,token,estaIniciado:!!usuario,iniciarSesion,registrarUsuario,cerrarSesion}}>{children}</SesionContext.Provider>
}
