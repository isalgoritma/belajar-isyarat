import { useEffect, useRef, useState } from 'react'

const pesanError = {
  NotAllowedError: 'Izin kamera ditolak. Izinkan kamera dari ikon di samping alamat, lalu muat ulang.',
  NotFoundError: 'Kamera tidak ditemukan.',
  NotReadableError: 'Kamera sedang dipakai aplikasi lain.',
}

export default function Camera() {
  const videoRef = useRef(null)
  const [error, setError] = useState('')
  const [siap, setSiap] = useState(false)

  useEffect(() => {
    let stream
    let batal = false

    async function mulai() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user' },
          audio: false,
        })
        // kalau komponen sudah ditutup duluan, langsung matikan kamera
        if (batal) {
          stream.getTracks().forEach((track) => track.stop())
          return
        }
        videoRef.current.srcObject = stream
      } catch (e) {
        if (!batal) setError(pesanError[e.name] || 'Kamera tidak bisa dibuka.')
      }
    }

    mulai()

    return () => {
      batal = true
      stream?.getTracks().forEach((track) => track.stop())
    }
  }, [])

  if (error) return <p>{error}</p>

  return (
    <div>
      {!siap && <p>Menyalakan kamera...</p>}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        onPlaying={() => setSiap(true)}
        style={{ width: '100%', maxWidth: 640, transform: 'scaleX(-1)' }}
      />
    </div>
  )
}