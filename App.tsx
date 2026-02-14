
import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import StyleSelector from './components/StyleSelector';
import { transformToSketch } from './services/geminiService';
import { ImageState, SketchStyle } from './types';

const App: React.FC = () => {
  const [imageState, setImageState] = useState<ImageState>({
    original: null,
    sketched: null,
    loading: false,
    error: null,
  });
  const [style, setStyle] = useState<SketchStyle>('pencil');
  const [adjustments, setAdjustments] = useState({
    contrast: 100,
    brightness: 100,
  });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultImageRef = useRef<HTMLImageElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageState({
          original: reader.result as string,
          sketched: null,
          loading: false,
          error: null,
        });
        // Reset adjustments for new image
        setAdjustments({ contrast: 100, brightness: 100 });
      };
      reader.onerror = () => {
        setImageState(prev => ({ ...prev, error: "Failed to read file." }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!imageState.original) return;

    setImageState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const result = await transformToSketch(imageState.original, style);
      setImageState(prev => ({
        ...prev,
        sketched: result,
        loading: false,
      }));
    } catch (err: any) {
      setImageState(prev => ({
        ...prev,
        loading: false,
        error: "Failed to transform image. Please check your connection or try a different image.",
      }));
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const downloadSketch = () => {
    if (!imageState.sketched || !resultImageRef.current) return;

    // To bake in the CSS filters, we use a canvas
    const canvas = document.createElement('canvas');
    const img = resultImageRef.current;
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');

    if (ctx) {
      // Apply the same filters used in the UI
      ctx.filter = `contrast(${adjustments.contrast}%) brightness(${adjustments.brightness}%)`;
      ctx.drawImage(img, 0, 0);

      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = `sketchify-pro-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const reset = () => {
    setImageState({
      original: null,
      sketched: null,
      loading: false,
      error: null,
    });
    setAdjustments({ contrast: 100, brightness: 100 });
  };

  return (
    <div className="min-h-screen pb-20 px-4 md:px-8 max-w-6xl mx-auto">
      <Header />

      <main className="mt-8 bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-6 md:p-10 border border-slate-100">
        {!imageState.original ? (
          <div 
            onClick={triggerFileInput}
            className="group cursor-pointer border-2 border-dashed border-slate-300 rounded-2xl p-12 md:p-20 text-center hover:border-indigo-400 hover:bg-slate-50 transition-all duration-300 flex flex-col items-center justify-center space-y-4"
          >
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
              <i className="fas fa-cloud-upload-alt text-2xl text-slate-400 group-hover:text-indigo-500"></i>
            </div>
            <div>
              <p className="text-xl font-medium text-slate-700">Click to upload a photo</p>
              <p className="text-slate-400 mt-2">JPG, PNG or WEBP formats supported</p>
            </div>
            <input 
              type="file" 
              className="hidden" 
              accept="image/*" 
              ref={fileInputRef}
              onChange={handleFileUpload}
            />
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Original Image Preview */}
              <div className="w-full md:w-1/2 space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-slate-400"></span>
                    Source Image
                  </h3>
                  <button 
                    onClick={reset}
                    className="text-sm text-slate-500 hover:text-red-500 transition-colors"
                  >
                    Change Photo
                  </button>
                </div>
                <div className="relative aspect-square md:aspect-video overflow-hidden rounded-2xl bg-slate-100 border border-slate-200">
                  <img 
                    src={imageState.original} 
                    alt="Original" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Transformation Controls */}
              <div className="w-full md:w-1/2 flex flex-col h-full space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                    Select Artistic Style
                  </h3>
                  <StyleSelector 
                    selectedStyle={style} 
                    onSelect={setStyle} 
                    disabled={imageState.loading}
                  />
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={imageState.loading}
                  className={`w-full py-4 px-8 rounded-2xl text-white font-bold text-lg shadow-lg transition-all transform hover:-translate-y-1 active:translate-y-0 ${
                    imageState.loading 
                      ? 'bg-slate-400 cursor-not-allowed' 
                      : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200'
                  }`}
                >
                  {imageState.loading ? (
                    <span className="flex items-center justify-center gap-3">
                      <i className="fas fa-circle-notch animate-spin"></i>
                      Artist is sketching...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-3">
                      <i className="fas fa-magic"></i>
                      Transform into Sketch
                    </span>
                  )}
                </button>

                {imageState.error && (
                  <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100 flex items-start gap-3">
                    <i className="fas fa-exclamation-circle mt-0.5"></i>
                    <p>{imageState.error}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Result Area */}
            {(imageState.sketched || imageState.loading) && (
              <div className="mt-12 pt-12 border-t border-slate-100 space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <h3 className="text-2xl font-serif text-slate-800">Masterpiece Preview</h3>
                  {imageState.sketched && (
                    <div className="flex gap-3 w-full md:w-auto">
                      <button 
                        onClick={downloadSketch}
                        className="flex-1 md:flex-none px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold transition-all shadow-md shadow-indigo-100 flex items-center justify-center gap-2"
                      >
                        <i className="fas fa-download"></i> Save Final Art
                      </button>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Image Display */}
                  <div className="lg:col-span-2 relative group overflow-hidden rounded-3xl bg-slate-50 border border-slate-200 min-h-[400px] flex items-center justify-center">
                    {imageState.loading ? (
                      <div className="flex flex-col items-center gap-4 p-8 text-center">
                        <div className="relative w-24 h-24">
                          <div className="absolute inset-0 border-4 border-slate-200 rounded-full"></div>
                          <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
                          <i className="fas fa-pencil-alt absolute inset-0 flex items-center justify-center text-2xl text-indigo-600"></i>
                        </div>
                        <p className="text-slate-500 font-medium italic">Simulating high-quality hand-drawn textures...</p>
                      </div>
                    ) : (
                      <img 
                        ref={resultImageRef}
                        src={imageState.sketched!} 
                        alt="Transformed Sketch" 
                        style={{ 
                          filter: `contrast(${adjustments.contrast}%) brightness(${adjustments.brightness}%)` 
                        }}
                        className="w-full h-auto shadow-2xl transition-all duration-300"
                      />
                    )}
                  </div>

                  {/* Adjustment Controls */}
                  {imageState.sketched && (
                    <div className="lg:col-span-1 p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-8 self-start">
                      <div className="flex items-center gap-2 text-slate-800 font-bold mb-2">
                        <i className="fas fa-sliders-h text-indigo-600"></i>
                        <span>Fine-Tune Result</span>
                      </div>
                      
                      {/* Boldness Slider */}
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <label className="text-sm font-medium text-slate-600">Stroke Boldness</label>
                          <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">{adjustments.contrast}%</span>
                        </div>
                        <input 
                          type="range" 
                          min="50" 
                          max="200" 
                          value={adjustments.contrast}
                          onChange={(e) => setAdjustments(prev => ({ ...prev, contrast: parseInt(e.target.value) }))}
                          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                        />
                      </div>

                      {/* Brightness Slider */}
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <label className="text-sm font-medium text-slate-600">Paper Brightness</label>
                          <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">{adjustments.brightness}%</span>
                        </div>
                        <input 
                          type="range" 
                          min="50" 
                          max="150" 
                          value={adjustments.brightness}
                          onChange={(e) => setAdjustments(prev => ({ ...prev, brightness: parseInt(e.target.value) }))}
                          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                        />
                      </div>

                      <div className="pt-4 border-t border-slate-200">
                        <p className="text-xs text-slate-400 italic">
                          Adjusting these settings enhances the physical textures of the AI generation.
                        </p>
                        <button 
                          onClick={() => setAdjustments({ contrast: 100, brightness: 100 })}
                          className="mt-4 text-xs text-indigo-600 hover:underline font-medium"
                        >
                          Reset to default
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="mt-16 text-center text-slate-400 text-sm">
        <p>&copy; {new Date().getFullYear()} Sketchify AI Pro. Created for artistic excellence.</p>
        <p className="mt-2 flex items-center justify-center gap-2">
          Made with <i className="fas fa-heart text-red-400"></i> using Gemini Vision
        </p>
      </footer>
    </div>
  );
};

export default App;
