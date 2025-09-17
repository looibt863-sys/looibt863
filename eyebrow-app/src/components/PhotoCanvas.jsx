import { useRef, useEffect, useState } from 'react'
import './PhotoCanvas.css'

const PhotoCanvas = ({ photo, selectedEyebrow, settings, onPhotoUpload }) => {
  const canvasRef = useRef(null)
  const fileInputRef = useRef(null)
  const [canvasSize, setCanvasSize] = useState({ width: 600, height: 400 })

  // Handle photo upload
  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const img = new Image()
        img.onload = () => {
          // Calculate canvas size to maintain aspect ratio
          const maxWidth = 600
          const maxHeight = 400
          let { width, height } = img
          
          if (width > maxWidth) {
            height = (height * maxWidth) / width
            width = maxWidth
          }
          if (height > maxHeight) {
            width = (width * maxHeight) / height
            height = maxHeight
          }
          
          setCanvasSize({ width, height })
          onPhotoUpload({ src: e.target.result, originalWidth: img.width, originalHeight: img.height })
        }
        img.src = e.target.result
      }
      reader.readAsDataURL(file)
    }
  }

  // Draw everything on canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Draw uploaded photo
    if (photo) {
      const img = new Image()
      img.onload = () => {
        ctx.drawImage(img, 0, 0, canvasSize.width, canvasSize.height)
        
        // Draw eyebrows if selected
        if (selectedEyebrow) {
          drawEyebrows(ctx)
        }
      }
      img.src = photo.src
    } else {
      // Draw placeholder
      ctx.fillStyle = '#f0f0f0'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = '#888'
      ctx.font = '18px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('Click to upload your photo', canvas.width / 2, canvas.height / 2)
    }
  }, [photo, selectedEyebrow, settings, canvasSize])

  // Draw eyebrows on canvas
  const drawEyebrows = (ctx) => {
    if (!selectedEyebrow) return

    const { leftX, leftY, rightX, rightY, leftAngle, rightAngle, distance, scale } = settings

    // Calculate eyebrow positions based on distance setting
    const centerX = canvasSize.width / 2
    const leftEyebrowX = centerX - distance / 2
    const rightEyebrowX = centerX + distance / 2

    // Draw left eyebrow
    ctx.save()
    ctx.translate(leftEyebrowX, leftY)
    ctx.rotate((leftAngle * Math.PI) / 180)
    ctx.scale(scale, scale)
    
    const leftEyebrow = new Image()
    leftEyebrow.onload = () => {
      ctx.drawImage(leftEyebrow, -leftEyebrow.width / 2, -leftEyebrow.height / 2)
    }
    leftEyebrow.src = selectedEyebrow.src
    ctx.restore()

    // Draw right eyebrow (flipped)
    ctx.save()
    ctx.translate(rightEyebrowX, rightY)
    ctx.rotate((rightAngle * Math.PI) / 180)
    ctx.scale(-scale, scale) // Flip horizontally for right eyebrow
    
    const rightEyebrow = new Image()
    rightEyebrow.onload = () => {
      ctx.drawImage(rightEyebrow, -rightEyebrow.width / 2, -rightEyebrow.height / 2)
    }
    rightEyebrow.src = selectedEyebrow.src
    ctx.restore()
  }

  const handleCanvasClick = () => {
    if (!photo) {
      fileInputRef.current?.click()
    }
  }

  return (
    <div className="photo-canvas-container">
      <h3>Photo Editor</h3>
      
      <div className="canvas-wrapper">
        <canvas
          ref={canvasRef}
          width={canvasSize.width}
          height={canvasSize.height}
          onClick={handleCanvasClick}
          className="photo-canvas"
        />
      </div>

      <div className="upload-controls">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          style={{ display: 'none' }}
        />
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="upload-btn"
        >
          {photo ? 'Change Photo' : 'Upload Photo'}
        </button>
        
        {photo && (
          <button 
            onClick={() => onPhotoUpload(null)}
            className="clear-btn"
          >
            Clear Photo
          </button>
        )}
      </div>
    </div>
  )
}

export default PhotoCanvas