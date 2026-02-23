import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import AppointmentForm from './AppointmentForm';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AppointmentModal({ isOpen, onClose }: AppointmentModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-dental-dark">
            Book an Appointment
          </DialogTitle>
          <DialogDescription>
            Fill out the form below and we'll get back to you shortly to confirm your appointment.
          </DialogDescription>
        </DialogHeader>
        <AppointmentForm onSuccess={onClose} />
      </DialogContent>
    </Dialog>
  );
}
