import { useState } from 'react'
import Camera from './components/Camera'

export default function App() {
  const [aktif, setAktif] = useState(false)

  return (
    <main style={{ padding: 16, textAlign: 'center' }}>
      <h1>Belajar Isyarat</h1>
      <button onClick={() => setAktif(!aktif)}>
        {aktif ? 'Matikan kamera' : 'Nyalakan kamera'}
      </button>
      {aktif && <Camera />}
    </main>
  )
}