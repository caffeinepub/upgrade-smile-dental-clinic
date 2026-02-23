import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';

interface AppointmentFormData {
  patientName: string;
  appointmentType: string;
  insuranceProvider: string;
  preferredDateTime: string;
  contactEmail: string;
}

export function useAppointmentMutation() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: AppointmentFormData) => {
      if (!actor) {
        throw new Error('Actor not initialized');
      }
      
      await actor.submitAppointmentRequest(
        data.patientName,
        data.appointmentType,
        data.insuranceProvider,
        data.preferredDateTime,
        data.contactEmail
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
    },
  });
}
