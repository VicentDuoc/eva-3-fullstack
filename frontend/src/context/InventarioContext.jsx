import {createContext,useContext,useEffect,useState,useCallback} from 'react'
import {api} from '../api'
import {catalogoOriginal,actualizarCatalogo} from '../data/libros'
import {useSesion} from './SesionContext'
const InventarioContext=createContext(null)
export const useInventario=()=>useContext(InventarioContext)
const slug=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-')
export function InventarioProvider({children}){
 const {token}=useSesion();const [libros,setLibros]=useState([]),[categorias,setCategorias]=useState([]),[cargando,setCargando]=useState(true),[error,setError]=useState('')
 const recargar=useCallback(async()=>{try{const [ps,cs]=await Promise.all([api('/products'),api('/categories')]);const mapped=ps.map(p=>{const original=catalogoOriginal.find(l=>slug(l.titulo)===slug(p.title));return {...original,id:p.id,titulo:p.title,autor:p.author,precio:Number(p.price),stock:p.stock,isbn:p.isbn,categoria:p.category.name,categoriaId:slug(p.category.name),categoryId:p.category.id,img:original?.img||'/icon-no-bg.png',seccion:original?.seccion||'destacado',precioAntes:undefined,descuento:undefined}});actualizarCatalogo(mapped);setLibros(mapped);setCategorias(cs);setError('')}catch(e){setError(e.message);throw e}finally{setCargando(false)}},[])
 useEffect(()=>{recargar().catch(()=>{})},[recargar])
 const stockDe=id=>libros.find(p=>p.id===id)?.stock??0
 async function establecerStock(id,stock){const p=libros.find(x=>x.id===id);await api(`/admin/products/${id}`,{method:'PUT',token,body:{title:p.titulo,author:p.autor,isbn:p.isbn,price:p.precio,categoryId:p.categoryId,stock}});await recargar()}
 return <InventarioContext.Provider value={{libros,categorias,stockDe,establecerStock,recargar,cargando,error}}>{cargando?<p className="p-4">Cargando catálogo…</p>:<>{error&&<div className="alert alert-danger">{error} <button onClick={()=>recargar().catch(()=>{})}>Reintentar</button></div>}{children}</>}</InventarioContext.Provider>
}
