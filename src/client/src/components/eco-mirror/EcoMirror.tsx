import React, { useRef, useState } from 'react';
import Webcam from 'react-webcam';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Camera, Pause, RefreshCw, X } from 'lucide-react';

interface EnvironmentalImpact {
  co2: number;
  lifespan: string;
  recommendations: string[];
  identifiedItems?: string[];
}

interface EcoMirrorProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EcoMirror({ isOpen, onClose }: EcoMirrorProps) {
  const webcamRef = useRef<Webcam>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [impact, setImpact] = useState<EnvironmentalImpact | null>(null);
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Configure camera to use rear-facing camera on mobile devices
  const videoConstraints = {
    facingMode: { exact: "environment" },
    width: 1280,
    height: 720
  };

  const analyzeImage = async (imageData: string) => {
    try {
      setIsAnalyzing(true);
      setError(null);

      const response = await fetch('/api/eco-mirror/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ image: imageData }),
      });

      if (!response.ok) {
        throw new Error('Failed to analyze image. Please try again.');
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setImpact(data);
    } catch (error) {
      console.error('Error analyzing image:', error);
      setError(error instanceof Error ? error.message : 'An error occurred while analyzing the image. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const captureImage = React.useCallback(() => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      if (imageSrc) {
        analyzeImage(imageSrc);
      } else {
        setError('Failed to capture image. Please make sure the camera is working properly.');
      }
    }
  }, [webcamRef]);

  const toggleCamera = () => {
    setCameraEnabled(!cameraEnabled);
    if (impact) setImpact(null);
    setError(null); // Clear any existing errors when toggling camera
  };

  const handleClose = () => {
    setCameraEnabled(false);
    setImpact(null);
    setError(null);
    setIsAnalyzing(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <motion.div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="w-full max-w-4xl bg-white rounded-lg overflow-hidden"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
      >
        <div className="p-4 bg-primary/10 flex justify-between items-center">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Camera className="h-6 w-6" />
            EcoMirror - Environmental Impact Scanner
          </h2>
          <Button variant="ghost" size="icon" onClick={handleClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="relative h-[60vh] w-full bg-black">
          {cameraEnabled ? (
            <>
              <Webcam
                ref={webcamRef}
                audio={false}
                screenshotFormat="image/jpeg"
                videoConstraints={videoConstraints}
                className="w-full h-full object-cover"
                onUserMediaError={(err) => {
                  console.error('Camera error:', err);
                  setError('Failed to access camera. Please make sure you have granted camera permissions.');
                  setCameraEnabled(false);
                }}
              />

              {impact && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute top-4 right-4 w-80"
                >
                  <Card className="bg-white/90 backdrop-blur">
                    <div className="p-4">
                      <h3 className="text-lg font-semibold mb-2">Environmental Impact</h3>
                      {impact.identifiedItems && impact.identifiedItems.length > 0 && (
                        <div className="mb-3">
                          <p className="text-sm font-medium">Identified Items:</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {impact.identifiedItems.map((item, index) => (
                              <span
                                key={index}
                                className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full"
                              >
                                {item.replace('_', ' ')}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      <div className="space-y-2">
                        <p className="text-sm font-medium">CO₂ Footprint: <span className="text-primary">{impact.co2}kg</span></p>
                        <p className="text-sm font-medium">Lifespan: <span className="text-gray-600">{impact.lifespan}</span></p>
                        <div className="mt-4">
                          <h4 className="text-sm font-medium mb-2">Recommendations:</h4>
                          <ul className="text-sm space-y-1">
                            {impact.recommendations.map((rec, index) => (
                              <li key={index} className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                {rec}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              )}

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute top-4 right-4 w-80"
                >
                  <Card className="bg-red-50 border-red-200">
                    <div className="p-4">
                      <h3 className="text-red-600 font-medium">Error</h3>
                      <p className="text-sm text-red-500">{error}</p>
                    </div>
                  </Card>
                </motion.div>
              )}

              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-4">
                <Button
                  variant="secondary"
                  size="lg"
                  className="bg-white/90 backdrop-blur"
                  onClick={captureImage}
                  disabled={isAnalyzing}
                >
                  {isAnalyzing ? (
                    <RefreshCw className="h-6 w-6 animate-spin" />
                  ) : (
                    <Camera className="h-6 w-6" />
                  )}
                  {isAnalyzing ? 'Analyzing...' : 'Analyze Impact'}
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  className="bg-white/90 backdrop-blur"
                  onClick={toggleCamera}
                >
                  <Pause className="h-6 w-6" />
                  Pause Camera
                </Button>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full">
              <Button
                variant="secondary"
                size="lg"
                onClick={toggleCamera}
                className="bg-white/90 backdrop-blur"
              >
                <Camera className="h-6 w-6 mr-2" />
                Enable Camera
              </Button>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}