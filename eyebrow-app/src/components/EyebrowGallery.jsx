import { useState, useEffect } from 'react'
import './EyebrowGallery.css'

const EyebrowGallery = ({ onEyebrowSelect, selectedEyebrow }) => {
  const [eyebrowTemplates, setEyebrowTemplates] = useState([])

  // Generate sample eyebrow templates (in a real app, these would be loaded from a server)
  useEffect(() => {
    const templates = [
      {
        id: 1,
        name: 'Natural Arch',
        src: generateEyebrowSVG('natural'),
        category: 'Natural'
      },
      {
        id: 2,
        name: 'Bold Straight',
        src: generateEyebrowSVG('straight'),
        category: 'Bold'
      },
      {
        id: 3,
        name: 'High Arch',
        src: generateEyebrowSVG('high-arch'),
        category: 'Dramatic'
      },
      {
        id: 4,
        name: 'Soft Curve',
        src: generateEyebrowSVG('soft'),
        category: 'Natural'
      },
      {
        id: 5,
        name: 'Angular',
        src: generateEyebrowSVG('angular'),
        category: 'Bold'
      },
      {
        id: 6,
        name: 'Feathered',
        src: generateEyebrowSVG('feathered'),
        category: 'Natural'
      }
    ]
    setEyebrowTemplates(templates)
  }, [])

  // Generate SVG eyebrow shapes (placeholder function)
  function generateEyebrowSVG(type) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    svg.setAttribute('width', '100')
    svg.setAttribute('height', '30')
    svg.setAttribute('viewBox', '0 0 100 30')
    
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    
    let pathData = ''
    switch (type) {
      case 'natural':
        pathData = 'M5,20 Q30,5 50,10 Q70,8 95,15 Q85,25 50,20 Q30,18 5,20 Z'
        break
      case 'straight':
        pathData = 'M5,15 L95,10 L95,18 L5,23 Z'
        break
      case 'high-arch':
        pathData = 'M5,25 Q30,3 50,5 Q70,3 95,20 Q85,28 50,15 Q30,13 5,25 Z'
        break
      case 'soft':
        pathData = 'M5,18 Q30,8 50,12 Q70,10 95,16 Q85,24 50,19 Q30,17 5,18 Z'
        break
      case 'angular':
        pathData = 'M5,20 L40,8 L50,6 L60,8 L95,12 L95,20 L60,16 L50,14 L40,16 L5,20 Z'
        break
      case 'feathered':
        pathData = 'M5,20 Q25,8 45,12 Q55,10 70,12 Q85,10 95,14 Q90,22 70,20 Q55,18 45,20 Q25,16 5,20 Z'
        break
      default:
        pathData = 'M5,20 Q50,5 95,15 Q85,25 50,20 Q25,18 5,20 Z'
    }
    
    path.setAttribute('d', pathData)
    path.setAttribute('fill', '#3d2914')
    path.setAttribute('stroke', '#2d1f0a')
    path.setAttribute('stroke-width', '1')
    
    svg.appendChild(path)
    
    // Convert SVG to data URL
    const serializer = new XMLSerializer()
    const svgString = serializer.serializeToString(svg)
    return `data:image/svg+xml;base64,${btoa(svgString)}`
  }

  const handleEyebrowClick = (eyebrow) => {
    onEyebrowSelect(eyebrow)
  }

  const categories = [...new Set(eyebrowTemplates.map(t => t.category))]

  return (
    <div className="eyebrow-gallery">
      <h3>Eyebrow Templates</h3>
      
      {categories.map(category => (
        <div key={category} className="category-section">
          <h4 className="category-title">{category}</h4>
          <div className="eyebrow-grid">
            {eyebrowTemplates
              .filter(template => template.category === category)
              .map(template => (
                <div
                  key={template.id}
                  className={`eyebrow-item ${selectedEyebrow?.id === template.id ? 'selected' : ''}`}
                  onClick={() => handleEyebrowClick(template)}
                >
                  <div className="eyebrow-preview">
                    <img 
                      src={template.src} 
                      alt={template.name}
                      className="eyebrow-image"
                    />
                  </div>
                  <p className="eyebrow-name">{template.name}</p>
                </div>
              ))
            }
          </div>
        </div>
      ))}
      
      {selectedEyebrow && (
        <div className="selected-info">
          <h4>Selected: {selectedEyebrow.name}</h4>
          <p>Use the controls below to adjust position and angle</p>
        </div>
      )}
    </div>
  )
}

export default EyebrowGallery