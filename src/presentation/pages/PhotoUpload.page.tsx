import { useState } from 'react';
import imageCompression from 'browser-image-compression';
import type { Ticket } from '../../domain/entities/Ticket.entity';
import type { Unidad } from '../../domain/entities/Unidad.entity';
import { PhotoType } from '../../domain/entities/Photo.entity';

interface PhotoUploadPageProps {
    
  ticket: Ticket;
  unidad: Unidad;
  // onCancel: () => void;
  onComplete: () => void;
  onUpload: (photos: { type: PhotoType; file: File }[]) => Promise<{ success: boolean; message?: string }>;
}

interface PhotoSlot {
  type: PhotoType;
  label: string;
  file: File | null;
  preview: string | null;
}

export default function PhotoUploadPage({ 
  ticket, 
  unidad, 
  // onCancel, 
  onComplete,
  onUpload 
}: PhotoUploadPageProps) {
  const [photos, setPhotos] = useState<PhotoSlot[]>([
    { type: PhotoType.SAFESEALONEINITIAL, label: 'PRIMER SELLO INICIAL', file: null, preview: null },
    { type: PhotoType.SAFESEALTWOINITIAL, label: 'SEGUNDO SELLO INICIAL', file: null, preview: null },
    { type: PhotoType.FUELTANKONE, label: 'TANQUE DE COMBUSTIBLE 1', file: null, preview: null },
    { type: PhotoType.FUELTANKTWO, label: 'TANQUE DE COMBUSTIBLE 2', file: null, preview: null },
    { type: PhotoType.SAFESEALONEFINAL, label: 'PRIMER SELLO FINAL', file: null, preview: null },
    { type: PhotoType.SAFESEALTWOFINAL, label: 'SEGUNDO SELLO FINAL', file: null, preview: null },
    { type: PhotoType.ECONOMICNUMBER, label: 'NUMERO ECONOMICO', file: null, preview: null },
    { type: PhotoType.LITERSDISPENSARY, label: 'LITROS DISPENSADOS', file: null, preview: null },
  ]);

  const [uploading, setUploading] = useState(false);
  const [compressing, setCompressing] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Función de compresión de imágenes
  const handlePhotoSelect = async (index: number, file: File | null | undefined) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Por favor selecciona un archivo de imagen valido');
      return;
    }

    setCompressing(index);
    setError(null);

    const options = {
      maxSizeMB: 1,
      maxWidthOrHeight: 1920,
      useWebWorker: true,
      initialQuality: 0.8
    };

    try {
      // 1. Comprimir la imagen (Esto devuelve un Blob)
      const compressedBlob = await imageCompression(file, options);

      // ---------------------------------------------------------
      // 🔥 EL CAMBIO CLAVE: Convertir el Blob a un File con nombre
      // ---------------------------------------------------------
      const compressedFile = new File([compressedBlob], file.name, {
        type: compressedBlob.type, // Mantiene el tipo (ej. image/jpeg)
        lastModified: Date.now(),
      });

      console.log(`Imagen ${index + 1}:`, {
        original: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
        comprimida: `${(compressedFile.size / 1024 / 1024).toFixed(2)} MB`,
        reduccion: `${(((file.size - compressedFile.size) / file.size) * 100).toFixed(0)}%`,
        tipo: compressedFile.type, // Verificamos que sea image/jpeg o png
        nombre: compressedFile.name // Verificamos que tenga nombre
      });

      // 2. Generar preview (funciona igual con File o Blob)
      const previewUrl = await imageCompression.getDataUrlFromFile(compressedFile);

      // 3. Actualizar estado
      const newPhotos = [...photos];
      newPhotos[index] = {
        ...newPhotos[index],
        file: compressedFile, // Ahora guardamos un File real, no un Blob anónimo
        preview: previewUrl
      };
      setPhotos(newPhotos);

    } catch (err) {
      console.error('Error comprimiendo imagen:', err);
      setError('Error al procesar la imagen. Intenta con otra foto.');
    } finally {
      setCompressing(null);
    }
  };

  const handleRemovePhoto = (index: number) => {
    const newPhotos = [...photos];
    newPhotos[index] = {
      ...newPhotos[index],
      file: null,
      preview: null
    };
    setPhotos(newPhotos);
  };

  const allPhotosUploaded = photos.every(photo => photo.file !== null);

  const handleSubmit = async () => {
    if (!allPhotosUploaded) {
      setError('Por favor sube todas las 8 fotos requeridas');
      return;
    }

    setUploading(true);
    setError(null);

    try {
      const photosToUpload = photos.map(photo => ({
        type: photo.type,
        file: photo.file!
      }));

    console.log('📤 Datos que se enviarán:', photosToUpload);
    console.log('📋 Cantidad de fotos:', photosToUpload.length);
    photosToUpload.forEach((photo, idx) => {
      console.log(`Foto ${idx + 1}:`, {
        type: photo.type,
        fileName: photo.file.name,
        fileSize: `${(photo.file.size / 1024).toFixed(2)} KB`,
        fileType: photo.file.type
      });
    });


      const result = await onUpload(photosToUpload);

      // ✅ Ver la respuesta del servidor
    console.log('📥 Respuesta del servidor:', result);

      if (result.success) {
        onComplete();
      } else {
        setError(result.message || 'Error al subir las fotos');
      }
    } catch (err) {
      console.error('❌ Error completo:', err);
      setError('Error al subir las fotos. Por favor intenta de nuevo.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden p-4">
      <div className="fixed inset-0 -z-10">
        <img 
          src="/LogoDXOpacity20.jpg" 
          alt="Background" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-center mb-4">
          <img 
            src="/LogoDX2023.svg" 
            alt="Dx Logo" 
            className="h-12 w-auto"
          />
        </div>

        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
          Carga de Evidencias
        </h2>

        <div className="bg-blue-50 rounded-lg p-3 mb-6">
          <div className="flex justify-between items-center text-sm">
            <div>
              <span className="text-gray-600">Ticket: </span>
              <span className="font-semibold text-blue-700">{ticket.ticket}-{ticket.id}</span>
            </div>
            <div>
              <span className="text-gray-600">Unidad: </span>
              <span className="font-semibold">{unidad.code}-{unidad.vehicleId}</span>
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-gray-600 mb-6">
          Por favor sube las 8 fotografias requeridas de la unidad
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {photos.map((photo, index) => (
            <div key={photo.type} className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-blue-500 transition-colors relative">
              <p className="text-sm font-semibold text-gray-700 mb-2 text-center">
                {photo.label}
              </p>

              {compressing === index && (
                <div className="absolute inset-0 bg-white/90 flex flex-col items-center justify-center rounded-lg z-10">
                  <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-xs font-semibold text-blue-600 mt-2">Optimizando...</p>
                </div>
              )}
              
              {photo.preview ? (
                <div className="relative">
                  <img 
                    src={photo.preview} 
                    alt={photo.label}
                    className="w-full h-40 object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemovePhoto(index)}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                    disabled={uploading || compressing !== null}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  {/* Botón Cámara */}
                  <label className="flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-lg cursor-pointer hover:bg-blue-700 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-xs font-bold">CAMARA</span>
                    <input
                      type="file"
                      accept="image/*"
                      capture="environment"
                      onChange={(e) => handlePhotoSelect(index, e.target.files?.[0])}
                      className="hidden"
                      disabled={uploading || compressing !== null}
                    />
                  </label>

                  {/* Botón Galería */}
                  <label className="flex items-center justify-center gap-2 bg-white border-2 border-gray-300 text-gray-600 py-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-xs font-bold">GALERIA</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handlePhotoSelect(index, e.target.files?.[0])}
                      className="hidden"
                      disabled={uploading || compressing !== null}
                    />
                  </label>
                </div>
              )}
            </div>
          ))}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        <div className="text-center mb-4">
          <span className="text-sm text-gray-600">
            Fotos cargadas: <span className="font-semibold text-blue-700">
              {photos.filter(p => p.file).length}/8
            </span>
          </span>
        </div>

        {/* SECCIÓN DE BOTONES MODIFICADA */}
        <div className="mt-8">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!allPhotosUploaded || uploading || compressing !== null}
            className={`w-full rounded-xl py-4 text-base font-bold text-white shadow-lg transition-all transform active:scale-95 ${
              allPhotosUploaded && !uploading && compressing === null
                ? 'bg-blue-700 hover:bg-blue-800' 
                : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            {uploading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                PROCESANDO ENVÍO...
              </span>
            ) : compressing !== null ? (
              'OPTIMIZANDO IMÁGENES...'
            ) : (
              'FINALIZAR Y ENVIAR EVIDENCIAS'
            )}
          </button>
          
          {/* EL BOTÓN DE CANCELAR HA SIDO ELIMINADO */}
          <p className="text-center text-xs text-gray-400 mt-4 italic">
            * Asegúrese de haber capturado todas las fotos antes de enviar.
          </p>
        </div>
      </div>
    </div>
  );
}