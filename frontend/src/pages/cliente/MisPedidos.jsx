import {useEffect,useState} from 'react'
import TarjetaPedido from '../../components/molecules/TarjetaPedido'
import PlantillaPanel from '../../components/templates/PlantillaPanel'
import {useSesion} from '../../context/SesionContext'
import {api} from '../../api'
export default function MisPedidos(){const {token}=useSesion();const [pedidos,setPedidos]=useState([]),[error,setError]=useState(''),[loading,setLoading]=useState(true);useEffect(()=>{api('/orders',{token}).then(setPedidos).catch(e=>setError(e.message)).finally(()=>setLoading(false))},[token]);return <PlantillaPanel titulo="Pedidos registrados">{loading?<p>Cargando…</p>:error?<p role="alert">{error}</p>:pedidos.length===0?<p>No hay pedidos.</p>:pedidos.map(p=><TarjetaPedido key={p.id} pedido={{id:p.id,fecha:new Date(p.createdAt).toLocaleDateString('es-CL'),estado:p.status,items:p.items.map(i=>({nombre:i.title,cantidad:i.quantity})),detalle:`Total: $${p.total} · ${p.customerEmail}`}}/>)}</PlantillaPanel>}
