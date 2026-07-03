import logo from './assets/logo.png'
import './App.css'

const apkUrl = new URL('./assets/getup.zip', import.meta.url).href

function App() {
  return (
    <section className="landing">
      <img src={logo} className="logo" alt="Logo" />
      <h1 className="title">getup</h1>
      <a href={apkUrl} download="getup.apk" className="download-btn">
        📥 Download APK
      </a>
    </section>
  )
}

export default App
