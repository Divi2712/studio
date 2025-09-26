import { z } from 'zod';

export const FdSchema = z.object({
  principal: z.coerce
    .number({ invalid_type_error: 'Please enter a valid amount.' })
    .min(1, { message: 'Amount must be greater than 0.' }),
  rate: z.coerce
    .number({ invalid_type_error: 'Please enter a valid rate.' })
    .min(0.1, { message: 'Interest rate must be positive.' })
    .max(25, { message: 'An interest rate above 25% is unlikely.' }),
  years: z.coerce
    .number({ invalid_type_error: 'Please enter a valid period.' })
    .min(0.5, { message: 'Period must be at least 6 months.' })
    .max(50, { message: 'Period cannot exceed 50 years.' }),
  compoundingFrequency: z.enum(['1', '2', '4', '12'], {
    errorMap: () => ({ message: 'Please select a compounding frequency.' }),
  }),
});

export type FdFormData = z.infer<typeof FdSchema>;
