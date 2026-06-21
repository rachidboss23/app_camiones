'use client'
import { useState } from 'react'

const EMPRESAS = ["Tad Red Cargo", "Tad Mobil", "Tad Spot", "Ariztia", "TRANSCOM", "Ruta Austral Transportes Ltda."]
const CONDUCTORES = ["Pedro Alarcón Vidal", "Brayan Cisternas", "Alexis Govel", "Juan Pérez", "Carlos Muñoz"]
const PATENTES_CAMION = ["TLU7650", "JTVH76", "SRGT92", "RBDW34", "TFSW94"]
const SERVICIOS_LISTA = [
  { nombre: "Lavado exterior estándar", precio: 40000 },
  { nombre: "Lavado exterior premium", precio: 47600 },
  { nombre: "Lavado interior estándar", precio: 35000 },
  { nombre: "Lavado motor", precio: 55000 },
  { nombre: "Lavado interior estanque", precio: 60000 },
  { nombre: "Limpieza profunda de chasis", precio: 70000 },
  { nombre: "Pulido y encerado de cabina", precio: 45000 },
  { nombre: "Lavado ecológico sin agua", precio: 30000 },
  { nombre: "Desgasificado de cisterna", precio: 99000 },
  { nombre: "Lavado interior + Drenado", precio: 98000 },
]

type Orden = {
  ot: string
  fecha: string
  empresa: string
  conductor: string
  patente: string
  servicios: string[]
  total: number
  pagado: boolean
}

type Servicio = {
  nombre: string
  precio: number
  busqueda: string
  sugerencias: typeof SERVICIOS_LISTA
}

const ORDENES_INICIALES: Orden[] = [
  { ot: "3744", fecha: "19/06/2026", empresa: "Tad Red Cargo", conductor: "Pedro Alarcón Vidal", patente: "TLU7650", servicios: ["Lavado exterior estándar"], total: 40000, pagado: true },
  { ot: "5765", fecha: "23/03/2026", empresa: "N/A", conductor: "—", patente: "SRGT92", servicios: ["Lavado motor"], total: 55000, pagado: false },
  { ot: "5748", fecha: "22/03/2026", empresa: "Tad Mobil", conductor: "Brayan Cisternas", patente: "JTVH76", servicios: ["Lavado exterior premium"], total: 47600, pagado: true },
  { ot: "5758", fecha: "22/03/2026", empresa: "Tad Mobil", conductor: "Carlos Muñoz", patente: "RBDW34", servicios: ["Lavado interior + Drenado"], total: 98000, pagado: false },
  { ot: "5722", fecha: "22/03/2026", empresa: "N/A", conductor: "—", patente: "TFSW94", servicios: ["Lavado exterior estándar", "Lavado motor"], total: 87600, pagado: false },
]

function formatCLP(n: number) {
  return "$" + Number(n).toLocaleString("es-CL")
}

// ── DASHBOARD ──────────────────────────────────────────────────────────────────
function Dashboard({ onNavigate, ordenes }: { onNavigate: (p: string) => void, ordenes: Orden[] }) {
  const totalVentas = ordenes.reduce((a, o) => a + o.total, 0)
  const totalServicios = ordenes.reduce((a, o) => a + o.servicios.length, 0)
  const promedio = Math.round(totalVentas / ordenes.length)
  const meses = ["Ene", "Feb", "Mar", "Abr", "May", "Jun"]
  const valores = [320000, 480000, 970204, 650000, 820000, totalVentas]
  const maxVal = Math.max(...valores)

  return (
    <div className="p-5">
      <h1 className="text-2xl font-extrabold text-gray-900 mb-1">Dashboard Truckclean</h1>
      <p className="text-gray-500 text-sm mb-6">Control de servicios y facturación de camiones</p>

      <div className="grid grid-cols-2 gap-3 mb-6">
        {[
          { label: "VENTAS TOTALES", value: formatCLP(totalVentas), sub: "+12% vs mes anterior", color: "#22c55e", bg: "#f0fdf4" },
          { label: "SERVICIOS TOTALES", value: String(totalServicios), sub: "Este mes", color: "#3b82f6", bg: "#eff6ff" },
          { label: "PROMEDIO VENTA", value: formatCLP(promedio), sub: "Por orden", color: "#f59e0b", bg: "#fffbeb" },
          { label: "DESGASIFICADOS", value: "1", sub: "Este mes", color: "#8b5cf6", bg: "#f5f3ff" },
        ].map(k => (
          <div key={k.label} style={{ background: k.bg, border: `2px solid ${k.color}`, borderRadius: 16, padding: "14px 12px" }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: k.color, letterSpacing: 1, marginBottom: 4 }}>{k.label}</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#111" }}>{k.value}</div>
            <div style={{ fontSize: 11, color: "#888", marginTop: 3 }}>{k.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ background: "#fff", borderRadius: 16, padding: 16, marginBottom: 20, border: "1px solid #e5e7eb" }}>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 2 }}>Tendencia de Ingresos</div>
        <div style={{ fontSize: 12, color: "#888", marginBottom: 14 }}>Últimos 6 meses (CLP)</div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 80 }}>
          {meses.map((m, i) => (
            <div key={m} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <div style={{ width: "100%", height: Math.round((valores[i] / maxVal) * 68) + "px", background: i === 5 ? "#22c55e" : "#d1fae5", borderRadius: "6px 6px 0 0" }} />
              <span style={{ fontSize: 10, color: "#888" }}>{m}</span>
            </div>
          ))}
        </div>
      </div>

      <button onClick={() => onNavigate("nueva-orden")} style={{ width: "100%", background: "#111", color: "#fff", border: "none", borderRadius: 16, padding: "18px 0", fontSize: 18, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
        <span style={{ fontSize: 22 }}>＋</span> Nueva Orden de Trabajo
      </button>
    </div>
  )
}

// ── REGISTRO ──────────────────────────────────────────────────────────────────
function Registro({ ordenes, onVerDetalle }: { ordenes: Orden[], onVerDetalle: (o: Orden) => void }) {
  const [busqueda, setBusqueda] = useState("")
  const filtradas = ordenes.filter(o =>
    o.ot.includes(busqueda) ||
    o.empresa.toLowerCase().includes(busqueda.toLowerCase()) ||
    o.patente.toLowerCase().includes(busqueda.toLowerCase())
  )

  return (
    <div className="p-5">
      <h1 className="text-2xl font-extrabold text-gray-900 mb-1">Registro de Órdenes</h1>
      <p className="text-gray-500 text-sm mb-4">Lista de órdenes de trabajo recientes</p>

      <div style={{ position: "relative", marginBottom: 16 }}>
        <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 18 }}>🔍</span>
        <input value={busqueda} onChange={e => setBusqueda(e.target.value)} placeholder="Buscar por OT, empresa o patente..." style={{ width: "100%", padding: "14px 14px 14px 44px", fontSize: 16, borderRadius: 12, border: "2px solid #e5e7eb", outline: "none", fontFamily: "inherit" }} />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {filtradas.map((o, i) => (
          <div key={i} onClick={() => onVerDetalle(o)} style={{ background: "#fff", borderRadius: 14, padding: "14px 16px", border: `2px solid ${o.pagado ? "#bbf7d0" : "#fee2e2"}`, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span style={{ fontWeight: 800, fontSize: 16, color: "#111" }}>OT #{o.ot}</span>
                <span style={{ fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 20, background: o.pagado ? "#dcfce7" : "#fee2e2", color: o.pagado ? "#16a34a" : "#dc2626" }}>{o.pagado ? "PAGADO" : "PENDIENTE"}</span>
              </div>
              <div style={{ fontSize: 13, color: "#555" }}>{o.empresa} · {o.patente}</div>
              <div style={{ fontSize: 12, color: "#999", marginTop: 2 }}>{o.fecha}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontWeight: 800, fontSize: 16, color: "#111" }}>{formatCLP(o.total)}</div>
              <div style={{ fontSize: 14, color: "#888" }}>→</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ height: 80 }} />
    </div>
  )
}

// ── NUEVA ORDEN ───────────────────────────────────────────────────────────────
function NuevaOrden({ onCrear, onCancelar }: { onCrear: (o: Orden) => void, onCancelar: () => void }) {
  const hoy = new Date().toLocaleDateString("es-CL", { day: "2-digit", month: "2-digit", year: "numeric" })
  const [paso, setPaso] = useState(1)
  const [empresa, setEmpresa] = useState("")
  const [empresaSug, setEmpresaSug] = useState<string[]>([])
  const [conductor, setConductor] = useState("")
  const [conductorSug, setConductorSug] = useState<string[]>([])
  const [patenteCamion, setPatenteCamion] = useState("")
  const [patenteSug, setPatenteSug] = useState<string[]>([])
  const [patenteRampla, setPatenteRampla] = useState("")
  const [desgasificado, setDesgasificado] = useState(false)
  const [servicios, setServicios] = useState<Servicio[]>([{ nombre: "", precio: 0, busqueda: "", sugerencias: [] }])
  const [creado, setCreado] = useState(false)

  const totalOrden = servicios.reduce((a, s) => a + (s.precio || 0), 0)

  const inputStyle: React.CSSProperties = { width: "100%", padding: "14px 16px", fontSize: 16, borderRadius: 12, border: "2px solid #e5e7eb", outline: "none", fontFamily: "inherit", background: "#fff" }
  const labelStyle: React.CSSProperties = { fontSize: 13, fontWeight: 700, color: "#444", marginBottom: 6, display: "block" }

  function handleServicioBusqueda(idx: number, val: string) {
    const n = [...servicios]
    n[idx].busqueda = val
    n[idx].nombre = val
    n[idx].sugerencias = val.length > 0 ? SERVICIOS_LISTA.filter(s => s.nombre.toLowerCase().includes(val.toLowerCase())) : []
    setServicios(n)
  }
  function seleccionarServicio(idx: number, s: typeof SERVICIOS_LISTA[0]) {
    const n = [...servicios]
    n[idx].nombre = s.nombre; n[idx].busqueda = s.nombre; n[idx].precio = s.precio; n[idx].sugerencias = []
    setServicios(n)
  }

  function handleCrear() {
    const nueva: Orden = {
      ot: String(Math.floor(Math.random() * 9000) + 1000),
      fecha: hoy, empresa: empresa || "N/A", conductor, patente: patenteCamion || "—",
      servicios: servicios.filter(s => s.nombre).map(s => s.nombre),
      total: totalOrden, pagado: false,
    }
    onCrear(nueva); setCreado(true)
  }

  if (creado) return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "70vh", padding: 32, textAlign: "center" }}>
      <div style={{ fontSize: 72, marginBottom: 16 }}>✅</div>
      <h2 style={{ fontSize: 26, fontWeight: 800, color: "#16a34a", marginBottom: 8 }}>¡Orden Creada!</h2>
      <p style={{ fontSize: 16, color: "#555", marginBottom: 8 }}>Empresa: <strong>{empresa || "N/A"}</strong></p>
      <p style={{ fontSize: 16, color: "#555", marginBottom: 24 }}>Total: <strong>{formatCLP(totalOrden)}</strong></p>
      <button onClick={onCancelar} style={{ background: "#111", color: "#fff", border: "none", borderRadius: 14, padding: "16px 40px", fontSize: 17, fontWeight: 700, cursor: "pointer" }}>Volver al inicio</button>
    </div>
  )

  return (
    <div className="p-5">
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <button onClick={onCancelar} style={{ background: "#f3f4f6", border: "none", borderRadius: 10, padding: "8px 12px", fontSize: 18, cursor: "pointer" }}>←</button>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: "#111", margin: 0 }}>Nueva Orden de Trabajo</h1>
          <p style={{ color: "#888", fontSize: 13, margin: 0 }}>Fecha: {hoy}</p>
        </div>
      </div>

      <div style={{ display: "flex", gap: 6, marginBottom: 24 }}>
        {["Datos", "Servicios", "Confirmar"].map((p, i) => (
          <div key={p} style={{ flex: 1, textAlign: "center" }}>
            <div style={{ height: 6, borderRadius: 3, marginBottom: 4, background: paso > i ? "#22c55e" : paso === i + 1 ? "#111" : "#e5e7eb" }} />
            <span style={{ fontSize: 11, fontWeight: 600, color: paso === i + 1 ? "#111" : "#aaa" }}>{p}</span>
          </div>
        ))}
      </div>

      {paso === 1 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label style={labelStyle}>🏢 Empresa transportista</label>
            <input value={empresa} onChange={e => { setEmpresa(e.target.value); setEmpresaSug(e.target.value ? EMPRESAS.filter(x => x.toLowerCase().includes(e.target.value.toLowerCase())) : []) }} placeholder="Escribe el nombre..." style={inputStyle} />
            {empresaSug.length > 0 && <div style={{ background: "#fff", border: "2px solid #e5e7eb", borderRadius: 10, marginTop: 4 }}>{empresaSug.map(s => <div key={s} onClick={() => { setEmpresa(s); setEmpresaSug([]) }} style={{ padding: "12px 16px", fontSize: 15, cursor: "pointer", borderBottom: "1px solid #f3f4f6" }}>{s}</div>)}</div>}
          </div>
          <div>
            <label style={labelStyle}>👤 Conductor</label>
            <input value={conductor} onChange={e => { setConductor(e.target.value); setConductorSug(e.target.value ? CONDUCTORES.filter(x => x.toLowerCase().includes(e.target.value.toLowerCase())) : []) }} placeholder="Nombre del conductor..." style={inputStyle} />
            {conductorSug.length > 0 && <div style={{ background: "#fff", border: "2px solid #e5e7eb", borderRadius: 10, marginTop: 4 }}>{conductorSug.map(s => <div key={s} onClick={() => { setConductor(s); setConductorSug([]) }} style={{ padding: "12px 16px", fontSize: 15, cursor: "pointer" }}>{s}</div>)}</div>}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label style={labelStyle}>🚛 Patente Camión</label>
              <input value={patenteCamion} onChange={e => { setPatenteCamion(e.target.value); setPatenteSug(e.target.value ? PATENTES_CAMION.filter(x => x.toLowerCase().includes(e.target.value.toLowerCase())) : []) }} placeholder="TLU7650" style={inputStyle} />
              {patenteSug.length > 0 && <div style={{ background: "#fff", border: "2px solid #e5e7eb", borderRadius: 10, marginTop: 4 }}>{patenteSug.map(s => <div key={s} onClick={() => { setPatenteCamion(s); setPatenteSug([]) }} style={{ padding: "10px 14px", fontSize: 14, cursor: "pointer" }}>{s}</div>)}</div>}
            </div>
            <div>
              <label style={labelStyle}>🔗 Patente Rampla</label>
              <input value={patenteRampla} onChange={e => setPatenteRampla(e.target.value)} placeholder="EFGH-34" style={inputStyle} />
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#fff", border: "2px solid #e5e7eb", borderRadius: 12, padding: "14px 16px" }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>¿Desgasificado?</div>
              <div style={{ fontSize: 13, color: "#888" }}>Marcar si aplica</div>
            </div>
            <div onClick={() => setDesgasificado(!desgasificado)} style={{ width: 52, height: 28, borderRadius: 14, cursor: "pointer", background: desgasificado ? "#22c55e" : "#d1d5db", position: "relative", transition: "background 0.2s" }}>
              <div style={{ width: 22, height: 22, borderRadius: 11, background: "#fff", position: "absolute", top: 3, left: desgasificado ? 27 : 3, transition: "left 0.2s", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
            </div>
          </div>
          <button onClick={() => setPaso(2)} style={{ background: "#111", color: "#fff", border: "none", borderRadius: 14, padding: "18px 0", fontSize: 18, fontWeight: 700, cursor: "pointer" }}>Siguiente → Agregar Servicios</button>
        </div>
      )}

      {paso === 2 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <p style={{ fontSize: 15, color: "#555" }}>Selecciona hasta 5 servicios realizados</p>
          {servicios.map((s, idx) => (
            <div key={idx} style={{ background: "#fff", border: "2px solid #e5e7eb", borderRadius: 14, padding: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ fontWeight: 700, fontSize: 14 }}>🔧 Servicio {idx + 1}</span>
                {idx > 0 && <button onClick={() => setServicios(servicios.filter((_, i) => i !== idx))} style={{ background: "#fee2e2", border: "none", borderRadius: 8, padding: "4px 10px", color: "#dc2626", fontWeight: 700, cursor: "pointer" }}>✕</button>}
              </div>
              <input value={s.busqueda} onChange={e => handleServicioBusqueda(idx, e.target.value)} placeholder="Escribe o selecciona servicio..." style={{ ...inputStyle, marginBottom: 8 }} />
              {s.sugerencias.length > 0 && (
                <div style={{ border: "2px solid #e5e7eb", borderRadius: 10, marginBottom: 8 }}>
                  {s.sugerencias.map(sug => <div key={sug.nombre} onClick={() => seleccionarServicio(idx, sug)} style={{ padding: "12px 14px", cursor: "pointer", borderBottom: "1px solid #f3f4f6", display: "flex", justifyContent: "space-between" }}><span style={{ fontSize: 14 }}>{sug.nombre}</span><span style={{ fontSize: 14, fontWeight: 700, color: "#22c55e" }}>{formatCLP(sug.precio)}</span></div>)}
                </div>
              )}
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 13, color: "#888" }}>Precio ($):</span>
                <input type="number" value={s.precio} onChange={e => { const n = [...servicios]; n[idx].precio = Number(e.target.value); setServicios(n) }} style={{ ...inputStyle, width: 140 }} />
              </div>
            </div>
          ))}
          {servicios.length < 5 && <button onClick={() => setServicios([...servicios, { nombre: "", precio: 0, busqueda: "", sugerencias: [] }])} style={{ background: "#f3f4f6", border: "2px dashed #d1d5db", borderRadius: 14, padding: "14px 0", fontSize: 15, fontWeight: 600, color: "#555", cursor: "pointer" }}>＋ Agregar otro servicio</button>}
          <div style={{ background: "#f0fdf4", border: "2px solid #22c55e", borderRadius: 14, padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontWeight: 700, fontSize: 16 }}>Total:</span>
            <span style={{ fontWeight: 800, fontSize: 22, color: "#16a34a" }}>{formatCLP(totalOrden)}</span>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => setPaso(1)} style={{ flex: 1, background: "#f3f4f6", border: "none", borderRadius: 14, padding: "16px 0", fontSize: 16, fontWeight: 600, cursor: "pointer" }}>← Atrás</button>
            <button onClick={() => setPaso(3)} style={{ flex: 2, background: "#111", color: "#fff", border: "none", borderRadius: 14, padding: "16px 0", fontSize: 17, fontWeight: 700, cursor: "pointer" }}>Revisar →</button>
          </div>
        </div>
      )}

      {paso === 3 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <p style={{ fontSize: 15, color: "#555" }}>Revisa los datos antes de crear la orden</p>
          {[["🏢 Empresa", empresa || "N/A"], ["👤 Conductor", conductor || "—"], ["🚛 Patente Camión", patenteCamion || "—"], ["🔗 Patente Rampla", patenteRampla || "—"], ["⚗️ Desgasificado", desgasificado ? "Sí" : "No"]].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "12px 16px", background: "#fff", borderRadius: 12, border: "1px solid #e5e7eb" }}>
              <span style={{ fontSize: 14, color: "#666" }}>{k}</span>
              <span style={{ fontSize: 14, fontWeight: 700 }}>{v}</span>
            </div>
          ))}
          <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e5e7eb", padding: "12px 16px" }}>
            <div style={{ fontSize: 14, color: "#666", marginBottom: 8 }}>🔧 Servicios</div>
            {servicios.filter(s => s.nombre).map((s, i) => <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}><span style={{ fontSize: 14 }}>{s.nombre}</span><span style={{ fontSize: 14, fontWeight: 700 }}>{formatCLP(s.precio)}</span></div>)}
          </div>
          <div style={{ background: "#f0fdf4", border: "2px solid #22c55e", borderRadius: 14, padding: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontWeight: 700, fontSize: 16 }}>TOTAL</span>
            <span style={{ fontWeight: 800, fontSize: 24, color: "#16a34a" }}>{formatCLP(totalOrden)}</span>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => setPaso(2)} style={{ flex: 1, background: "#f3f4f6", border: "none", borderRadius: 14, padding: "16px 0", fontSize: 16, fontWeight: 600, cursor: "pointer" }}>← Atrás</button>
            <button onClick={handleCrear} style={{ flex: 2, background: "#22c55e", color: "#fff", border: "none", borderRadius: 14, padding: "16px 0", fontSize: 17, fontWeight: 700, cursor: "pointer" }}>✓ Crear Orden</button>
          </div>
        </div>
      )}
    </div>
  )
}

// ── DETALLE ───────────────────────────────────────────────────────────────────
function DetalleOrden({ orden, onVolver }: { orden: Orden, onVolver: () => void }) {
  return (
    <div className="p-5">
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <button onClick={onVolver} style={{ background: "#f3f4f6", border: "none", borderRadius: 10, padding: "8px 12px", fontSize: 18, cursor: "pointer" }}>←</button>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: "#111", margin: 0 }}>Detalle OT #{orden.ot}</h1>
      </div>
      <div style={{ background: orden.pagado ? "#f0fdf4" : "#fef2f2", border: `2px solid ${orden.pagado ? "#22c55e" : "#ef4444"}`, borderRadius: 16, padding: 16, marginBottom: 20, textAlign: "center" }}>
        <div style={{ fontSize: 48, marginBottom: 4 }}>{orden.pagado ? "✅" : "⏳"}</div>
        <div style={{ fontSize: 16, fontWeight: 700, color: orden.pagado ? "#16a34a" : "#dc2626" }}>{orden.pagado ? "PAGADO" : "PAGO PENDIENTE"}</div>
      </div>
      {[["📅 Fecha", orden.fecha], ["🏢 Empresa", orden.empresa], ["👤 Conductor", orden.conductor], ["🚛 Patente", orden.patente]].map(([k, v]) => (
        <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "14px 16px", background: "#fff", borderRadius: 12, border: "1px solid #e5e7eb", marginBottom: 10 }}>
          <span style={{ fontSize: 15, color: "#666" }}>{k}</span>
          <span style={{ fontSize: 15, fontWeight: 700 }}>{v}</span>
        </div>
      ))}
      <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e5e7eb", padding: 16, marginBottom: 10 }}>
        <div style={{ fontSize: 14, color: "#666", marginBottom: 8, fontWeight: 600 }}>🔧 Servicios realizados</div>
        {orden.servicios.map((s, i) => <div key={i} style={{ padding: "8px 0", borderBottom: "1px solid #f3f4f6", fontSize: 15 }}>• {s}</div>)}
      </div>
      <div style={{ background: "#f0fdf4", border: "2px solid #22c55e", borderRadius: 14, padding: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontWeight: 700, fontSize: 16 }}>TOTAL</span>
        <span style={{ fontWeight: 800, fontSize: 24, color: "#16a34a" }}>{formatCLP(orden.total)}</span>
      </div>
    </div>
  )
}

// ── APP PRINCIPAL ──────────────────────────────────────────────────────────────
export default function Home() {
  const [pantalla, setPantalla] = useState("dashboard")
  const [ordenes, setOrdenes] = useState<Orden[]>(ORDENES_INICIALES)
  const [ordenDetalle, setOrdenDetalle] = useState<Orden | null>(null)

  return (
    <div style={{ maxWidth: 480, margin: "0 auto", minHeight: "100vh", background: "#f9fafb", fontFamily: "'Inter', system-ui, sans-serif", paddingBottom: 80 }}>
      {pantalla === "dashboard" && <Dashboard onNavigate={setPantalla} ordenes={ordenes} />}
      {pantalla === "registro" && <Registro ordenes={ordenes} onVerDetalle={o => { setOrdenDetalle(o); setPantalla("detalle") }} />}
      {pantalla === "nueva-orden" && <NuevaOrden onCrear={o => { setOrdenes([o, ...ordenes]); }} onCancelar={() => setPantalla("registro")} />}
      {pantalla === "detalle" && ordenDetalle && <DetalleOrden orden={ordenDetalle} onVolver={() => setPantalla("registro")} />}

      {pantalla !== "nueva-orden" && (
        <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 480, background: "#fff", borderTop: "1px solid #e5e7eb", display: "flex", zIndex: 100 }}>
          {[{ id: "dashboard", icon: "📊", label: "Inicio" }, { id: "nueva-orden", icon: "➕", label: "Nueva OT", main: true }, { id: "registro", icon: "📋", label: "Órdenes" }].map(tab => (
            <button key={tab.id} onClick={() => setPantalla(tab.id)} style={{ flex: 1, border: "none", background: "transparent", padding: tab.main ? "10px 0 14px" : "12px 0 14px", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
              {tab.main
                ? <div style={{ width: 48, height: 48, borderRadius: 24, background: "#111", display: "flex", alignItems: "center", justifyContent: "center", marginTop: -20, fontSize: 22, boxShadow: "0 4px 12px rgba(0,0,0,0.2)" }}><span style={{ color: "#fff" }}>➕</span></div>
                : <span style={{ fontSize: 22 }}>{tab.icon}</span>}
              <span style={{ fontSize: 11, fontWeight: 600, color: pantalla === tab.id ? "#111" : "#aaa" }}>{tab.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
