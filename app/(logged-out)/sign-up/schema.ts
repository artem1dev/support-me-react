import * as z from 'zod';

const accountTypeSchema = z
  .object({
    accountType: z.enum(['personal', 'company']),
    companyName: z.string().optional(),
    numberOfEmployees: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.accountType === 'company' && !data.companyName) {
      ctx.addIssue({
        code: 'custom',
        path: ['companyName'],
        message: 'Company name is required',
      });
    }

    if (data.accountType === 'company' && (!data.numberOfEmployees || parseInt(data.numberOfEmployees) < 1)) {
      ctx.addIssue({
        code: 'custom',
        path: ['numberOfEmployees'],
        message: 'Number of employees is required',
      });
    }
  });

const baseSchema = z.object({
  email: z.email(),
  dob: z.date().refine((date) => {
    const today = new Date();
    const eighteenYearsAgo = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());

    return date <= eighteenYearsAgo;
  }, 'You must be at least 18 years old'),
  acceptTerms: z.boolean(),
});

const passwordSchema = z
  .object({
    password: z
      .string()
      .min(8, 'Password must contain at least 8 characters')
      .refine((password) => {
        return /^(?=.*[!@#$%^&*])(?=.*[A-Z]).*$/.test(password);
      }, 'Password must contain at least 1 special character and 1 uppercase letter'),
    passwordConfirm: z.string(),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.passwordConfirm) {
      ctx.addIssue({
        code: 'custom',
        path: ['passwordConfirm'],
        message: 'Passwords do not match',
      });
    }
  });

export const formSchema = baseSchema.and(passwordSchema).and(accountTypeSchema);

export type FormSchemaType = z.infer<typeof formSchema>;
