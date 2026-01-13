import z from "zod";

const ProductSchema = z.object({
//   title: z.string().min(1, "Product title is required"),
//   vendor: z.string().min(1, "Vendor is required"),
//   thumbnail: z.string().url("Thumbnail must be a valid URL").optional(),
//   onlineStorePreviewUrl: z
//     .string()
//     .min(1, "Online store preview URL is required")
//     .url("Please provide a valid URL"),
});

export const NewModalFormSchema = z.object({
  firstName: z.string().min(1, "First Name is required"),
  lastName: z.string().min(1, "Last Name is required"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^[+]?[\d\s()-]{7,20}$/, "Please enter a valid phone number"),
  products: z.array(ProductSchema).min(1, "Please select at least one product"),
  message: z
    .string()
    .min(10, "Please provide more details (at least 10 characters)"),
});
