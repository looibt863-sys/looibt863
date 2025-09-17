import { useState } from 'react'
import './App.css'
import PhotoCanvas from './components/PhotoCanvas'
import EyebrowGallery from './components/EyebrowGallery'
import ControlPanel from './components/ControlPanel'

function App() {
  const [uploadedPhoto, setUploadedPhoto] = useState(null)
  const [selectedEyebrow, setSelectedEyebrow] = useState(null)
  const [eyebrowSettings, setEyebrowSettings] = useState({
    leftX: 100,
    leftY: 80,
    rightX: 200,
    rightY: 80,
    leftAngle: 0,
    rightAngle: 0,
    distance: 100,
    scale: 1
  })

  const handlePhotoUpload = (photo) => {
    setUploadedPhoto(photo)
  }

  const handleEyebrowSelect = (eyebrow) => {
    setSelectedEyebrow(eyebrow)
  }

  const handleSettingsChange = (newSettings) => {
    setEyebrowSettings(prev => ({ ...prev, ...newSettings }))
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Eyebrow Design Studio</h1>
        <p>Upload your photo and try different eyebrow styles</p>
      </header>
      
      <main className="app-main">
        <div className="photo-section">
          <PhotoCanvas 
            photo={uploadedPhoto}
            selectedEyebrow={selectedEyebrow}
            settings={eyebrowSettings}
            onPhotoUpload={handlePhotoUpload}
          />
          
          {selectedEyebrow && (
            <ControlPanel 
              settings={eyebrowSettings}
              onSettingsChange={handleSettingsChange}
            />
          )}
        </div>
        
        <div className="gallery-section">
          <EyebrowGallery 
            onEyebrowSelect={handleEyebrowSelect}
            selectedEyebrow={selectedEyebrow}
          />
        </div>
      </main>
    </div>
  )
}

export default App
