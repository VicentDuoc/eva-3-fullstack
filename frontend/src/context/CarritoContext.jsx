import { createContext, useContext, useMemo } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import { useInventario } from './InventarioContext'

const CarritoContext = createContext(null)

export function useCarrito() {
  const ctx = useContext(CarritoContext)
  if (!ctx) throw new Error('useCarrito debe usarse dentro de <CarritoProvider>')
  return ctx
}

export function CarritoProvider({ children }) {
  const [lineas, setLineas] = useLocalStorage('carrito-api-v1', [])
  const {libros} = useInventario()

  const items = useMemo(
    () =>
      lineas
        .map((l) => ({ ...libros.find(p=>p.id===l.id), cantidad: l.cantidad }))
        .filter((i) => i.id !== undefined),
    [lineas,libros],
  )

  const totalItems = items.reduce((acc, i) => acc + i.cantidad, 0)
  const total = items.reduce((acc, i) => acc + i.precio * i.cantidad, 0)

  const agregar = (libro, cantidad = 1) =>
    setLineas((prev) =>
      prev.some((l) => l.id === libro.id)
        ? prev.map((l) => (l.id === libro.id ? { ...l, cantidad: Math.min(libro.stock,l.cantidad + cantidad) } : l))
        : [...prev, { id: libro.id, cantidad: Math.min(libro.stock,cantidad) }],
    )

  const quitar = (id) => setLineas((prev) => prev.filter((l) => l.id !== id))

  const vaciar = () => setLineas([])

  return (
    <CarritoContext.Provider value={{ items, totalItems, total, agregar, quitar, vaciar }}>
      {children}
    </CarritoContext.Provider>
  )
}