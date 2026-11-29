import {Row,Col} from 'react-bootstrap'
import {Link} from 'react-router-dom'
import PlantillaPanel from '../../components/templates/PlantillaPanel'
import TarjetaEstadistica from '../../components/molecules/TarjetaEstadistica'
import {useInventario} from '../../context/InventarioContext'
export default function Dashboard(){const {libros}=useInventario();return <PlantillaPanel titulo="Dashboard"><Row className="g-4"><Col><TarjetaEstadistica titulo="Productos" valor={libros.length} variante="primary"/></Col><Col><TarjetaEstadistica titulo="Unidades en stock" valor={libros.reduce((n,p)=>n+p.stock,0)} variante="success"/></Col></Row><Link className="btn btn-primary mt-4 me-2" to="/panel/admin/productos">Gestionar catálogo</Link><Link className="btn btn-outline-primary mt-4" to="/panel/admin/pedidos">Pedidos</Link></PlantillaPanel>}
