import { useState } from 'react'
import './ControlPanel.css'

const ControlPanel = ({ settings, onSettingsChange }) => {
  const [activeTab, setActiveTab] = useState('position')

  const handleSliderChange = (property, value) => {
    onSettingsChange({ [property]: parseFloat(value) })
  }

  const resetSettings = () => {
    onSettingsChange({
      leftX: 100,
      leftY: 80,
      rightX: 200,
      rightY: 80,
      leftAngle: 0,
      rightAngle: 0,
      distance: 100,
      scale: 1
    })
  }

  return (
    <div className="control-panel">
      <h3>Adjustment Controls</h3>
      
      <div className="control-tabs">
        <button 
          className={`tab-btn ${activeTab === 'position' ? 'active' : ''}`}
          onClick={() => setActiveTab('position')}
        >
          Position
        </button>
        <button 
          className={`tab-btn ${activeTab === 'rotation' ? 'active' : ''}`}
          onClick={() => setActiveTab('rotation')}
        >
          Rotation
        </button>
        <button 
          className={`tab-btn ${activeTab === 'size' ? 'active' : ''}`}
          onClick={() => setActiveTab('size')}
        >
          Size
        </button>
      </div>

      <div className="control-content">
        {activeTab === 'position' && (
          <div className="control-section">
            <div className="control-group">
              <label>Distance Between Eyebrows</label>
              <div className="slider-container">
                <input
                  type="range"
                  min="50"
                  max="200"
                  value={settings.distance}
                  onChange={(e) => handleSliderChange('distance', e.target.value)}
                  className="slider"
                />
                <span className="slider-value">{Math.round(settings.distance)}px</span>
              </div>
            </div>

            <div className="control-group">
              <label>Left Eyebrow Height</label>
              <div className="slider-container">
                <input
                  type="range"
                  min="20"
                  max="150"
                  value={settings.leftY}
                  onChange={(e) => handleSliderChange('leftY', e.target.value)}
                  className="slider"
                />
                <span className="slider-value">{Math.round(settings.leftY)}px</span>
              </div>
            </div>

            <div className="control-group">
              <label>Right Eyebrow Height</label>
              <div className="slider-container">
                <input
                  type="range"
                  min="20"
                  max="150"
                  value={settings.rightY}
                  onChange={(e) => handleSliderChange('rightY', e.target.value)}
                  className="slider"
                />
                <span className="slider-value">{Math.round(settings.rightY)}px</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'rotation' && (
          <div className="control-section">
            <div className="control-group">
              <label>Left Eyebrow Angle</label>
              <div className="slider-container">
                <input
                  type="range"
                  min="-30"
                  max="30"
                  value={settings.leftAngle}
                  onChange={(e) => handleSliderChange('leftAngle', e.target.value)}
                  className="slider"
                />
                <span className="slider-value">{Math.round(settings.leftAngle)}°</span>
              </div>
            </div>

            <div className="control-group">
              <label>Right Eyebrow Angle</label>
              <div className="slider-container">
                <input
                  type="range"
                  min="-30"
                  max="30"
                  value={settings.rightAngle}
                  onChange={(e) => handleSliderChange('rightAngle', e.target.value)}
                  className="slider"
                />
                <span className="slider-value">{Math.round(settings.rightAngle)}°</span>
              </div>
            </div>

            <div className="sync-controls">
              <button 
                onClick={() => {
                  const avgAngle = (settings.leftAngle + settings.rightAngle) / 2
                  onSettingsChange({
                    leftAngle: avgAngle,
                    rightAngle: avgAngle
                  })
                }}
                className="sync-btn"
              >
                Sync Angles
              </button>
              
              <button 
                onClick={() => {
                  onSettingsChange({
                    leftAngle: 0,
                    rightAngle: 0
                  })
                }}
                className="reset-btn"
              >
                Reset Angles
              </button>
            </div>
          </div>
        )}

        {activeTab === 'size' && (
          <div className="control-section">
            <div className="control-group">
              <label>Eyebrow Size</label>
              <div className="slider-container">
                <input
                  type="range"
                  min="0.5"
                  max="2"
                  step="0.1"
                  value={settings.scale}
                  onChange={(e) => handleSliderChange('scale', e.target.value)}
                  className="slider"
                />
                <span className="slider-value">{Math.round(settings.scale * 100)}%</span>
              </div>
            </div>

            <div className="sync-controls">
              <button 
                onClick={() => onSettingsChange({ scale: 1 })}
                className="reset-btn"
              >
                Reset Size
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="panel-footer">
        <button onClick={resetSettings} className="reset-all-btn">
          Reset All Settings
        </button>
      </div>
    </div>
  )
}

export default ControlPanel