import { useState } from 'react';
import TicketConfirmationPage from '../pages/TicketConfirmation.page';
import PhotoUploadPage from '../pages/PhotoUpload.page';
import type { Ticket } from '../../domain/entities/Ticket.entity';
import type { Unidad } from '../../domain/entities/Unidad.entity';
import type { PhotoType } from '../../domain/entities/Photo.entity';

interface TicketPhotoWorkflowProps {
  ticket: Ticket;
  unidad: Unidad;
  onComplete: () => void;
  onCancel: () => void;
  onUploadPhotos: (photos: { type: PhotoType; file: File }[]) => Promise<{ success: boolean; message?: string }>;
}

type WorkflowStep = 'confirmation' | 'photo-upload';

export default function TicketPhotoWorkflow({
  ticket,
  unidad,
  onComplete,
  onCancel,
  onUploadPhotos
}: TicketPhotoWorkflowProps) {
  const [currentStep, setCurrentStep] = useState<WorkflowStep>('confirmation');

  const handleConfirm = () => {
    console.log('User confirmed, moving to photo upload');
    setCurrentStep('photo-upload');
  };

  const handleCancelFromConfirmation = () => {
    console.log('User cancelled from confirmation');
    onCancel();
  };

  // const handleCancelFromPhotoUpload = () => {
  //   console.log('User cancelled from photo upload, back to confirmation');
  //   setCurrentStep('confirmation');
  // };

  const handlePhotoUploadComplete = () => {
    console.log('Photos uploaded successfully');
    onComplete();
  };

  return (
    <>
      {currentStep === 'confirmation' && (
        <TicketConfirmationPage
          ticket={ticket}
          unidad={unidad}
          onCancel={handleCancelFromConfirmation}
          onConfirm={handleConfirm}
        />
      )}

      {currentStep === 'photo-upload' && (
        <PhotoUploadPage
          ticket={ticket}
          unidad={unidad}
          //onCancel={handleCancelFromPhotoUpload}
          onComplete={handlePhotoUploadComplete}
          onUpload={onUploadPhotos}
        />
      )}
    </>
  );
}