import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useAppointmentMutation } from '../hooks/useQueries';
import { toast } from 'sonner';
import { Calendar } from 'lucide-react';

interface AppointmentFormProps {
  onSuccess: () => void;
}

export default function AppointmentForm({ onSuccess }: AppointmentFormProps) {
  const [formData, setFormData] = useState({
    patientName: '',
    appointmentType: '',
    insuranceProvider: '',
    preferredDateTime: '',
    contactEmail: '',
  });

  const submitAppointment = useAppointmentMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await submitAppointment.mutateAsync(formData);
      toast.success('Appointment request submitted successfully! We\'ll contact you soon.');
      onSuccess();
    } catch (error) {
      toast.error('Failed to submit appointment. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="patientName" className="text-dental-dark">
          Full Name *
        </Label>
        <Input
          id="patientName"
          type="text"
          placeholder="Enter your full name"
          value={formData.patientName}
          onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
          required
          className="mt-1"
        />
      </div>
      
      <div>
        <Label htmlFor="appointmentType" className="text-dental-dark">
          Type of Appointment *
        </Label>
        <Select
          value={formData.appointmentType}
          onValueChange={(value) => setFormData({ ...formData, appointmentType: value })}
          required
        >
          <SelectTrigger className="mt-1">
            <SelectValue placeholder="Select appointment type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="checkup">Routine Check-up</SelectItem>
            <SelectItem value="cleaning">Teeth Cleaning</SelectItem>
            <SelectItem value="whitening">Teeth Whitening</SelectItem>
            <SelectItem value="cosmetic">Cosmetic Dentistry</SelectItem>
            <SelectItem value="orthodontics">Orthodontics</SelectItem>
            <SelectItem value="implants">Dental Implants</SelectItem>
            <SelectItem value="emergency">Emergency</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div>
        <Label htmlFor="insuranceProvider" className="text-dental-dark">
          Insurance Provider (Optional)
        </Label>
        <Input
          id="insuranceProvider"
          type="text"
          placeholder="Enter your insurance provider"
          value={formData.insuranceProvider}
          onChange={(e) => setFormData({ ...formData, insuranceProvider: e.target.value })}
          className="mt-1"
        />
      </div>
      
      <div>
        <Label htmlFor="preferredDateTime" className="text-dental-dark">
          Preferred Date & Time *
        </Label>
        <Input
          id="preferredDateTime"
          type="datetime-local"
          value={formData.preferredDateTime}
          onChange={(e) => setFormData({ ...formData, preferredDateTime: e.target.value })}
          required
          className="mt-1"
        />
      </div>
      
      <div>
        <Label htmlFor="contactEmail" className="text-dental-dark">
          Email Address *
        </Label>
        <Input
          id="contactEmail"
          type="email"
          placeholder="Enter your email"
          value={formData.contactEmail}
          onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
          required
          className="mt-1"
        />
      </div>
      
      <Button
        type="submit"
        className="w-full bg-dental-accent hover:bg-dental-accent/90 text-white rounded-full"
        size="lg"
        disabled={submitAppointment.isPending}
      >
        {submitAppointment.isPending ? (
          'Submitting...'
        ) : (
          <>
            <Calendar className="mr-2 h-5 w-5" />
            Submit Appointment Request
          </>
        )}
      </Button>
    </form>
  );
}
