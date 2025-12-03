// frontend/src/App.tsx
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useAccount } from 'wagmi'

export default function App() {
  const { address } = useAccount()

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #ff4d4d, #ffb800)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontFamily: 'Arial, sans-serif',
        padding: '20px',
        boxSizing: 'border-box',
      }}
    >
      <h1 style={{ fontSize: '4.5rem', marginBottom: '20px', textShadow: '0 4px 10px rgba(0,0,0,0.3)' }}>
        币安红包
      </h1>
      
      <p style={{ fontSize: '1.8rem', marginBottom: '40px' }}>
        每小时开抢一次 · 持有 ≥ 10,000 BNBRED 即可参与
      </p>

      <div style={{ marginBottom: '40px' }}>
        <ConnectButton />
      </div>

      {address ? (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '6rem', marginBottom: '20px' }}>🎉</div>
          <button
            style={{
              fontSize: '2.5rem',
              padding: '20px 60px',
              background: '#fff',
              color: '#d32f2f',
              border: 'none',
              borderRadius: '50px',
              cursor: 'pointer',
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
              fontWeight: 'bold',
            }}
          >
            开抢红包
          </button>
        </div>
      ) : (
        <p style={{ fontSize: '1.5rem' }}>请先连接钱包</p>
      )}
    </div>
  )
}