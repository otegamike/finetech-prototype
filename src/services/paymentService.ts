export type PaymentState = 'idle' | 'loading' | 'success' | 'declined' | 'requires_action';

// Toggle this to simulate different flows during development
const SIMULATION_MODE: 'success' | 'declined' | '3d_secure' = 'success'; // change this to test different states

export const processPayment = async (): Promise<{ status: PaymentState, message?: string }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (SIMULATION_MODE === 'success') {
        resolve({ status: 'success', message: 'Payment successful!' });
      } else if (SIMULATION_MODE === 'declined') {
        resolve({ status: 'declined', message: 'Your card was declined. Please try another.' });
      } else if (SIMULATION_MODE === '3d_secure') {
        resolve({ status: 'requires_action', message: 'Additional verification required.' });
      }
    }, 1500); // simulate network delay
  });
};

export const verify3DSecure = async (success: boolean): Promise<{ status: PaymentState, message?: string }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (success) {
        resolve({ status: 'success', message: 'Verification successful.' });
      } else {
        resolve({ status: 'declined', message: 'Verification failed.' });
      }
    }, 1200);
  });
};
