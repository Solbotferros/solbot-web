// src/content.config.ts
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection } from 'astro:content';

const legal = defineCollection({
  loader: glob({
    base: './src/content/legal',
    pattern: '**/*.{md,mdx}',
  }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    localizedSlug: z.string().optional(),
    updatedAt: z.coerce.date().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({
    base: './src/content/blog',
    pattern: '**/*.{md,mdx}',
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      localizedSlug: z.string(),
      description: z.string(),

      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),

      draft: z.boolean().default(false),
      featured: z.boolean().default(false),

      category: z.string().optional(),
      tags: z.array(z.string()).default([]),

      coverImage: image().optional(),
      coverAlt: z.string().optional(),

      cta: z
        .object({
          title: z.string().optional(),
          description: z.string().optional(),
        })
        .optional(),

      seoTitle: z.string().optional(),
      canonical: z.url().optional(),
      noindex: z.boolean().default(false),
    }),
});

const projects = defineCollection({
  loader: glob({
    base: './src/content/projects',
    pattern: '**/*.{md,mdx}',
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      localizedSlug: z.string(),

      location: z
        .object({
          name: z.string(),
          province: z.string().optional(),
          area: z.string().optional(),
          slug: z.string(),
        })
        .optional(),
      sector: z.enum([
        'industry',
        'architecture_and_renovations',
        'private_clients',
        'hospitality_and_events',
        'agriculture',
      ]),
      serviceKeys: z
        .array(
          z.enum(['welding', 'metal_structures', 'metalwork', 'metal_furniture', 'custom_parts']),
        )
        .default([]),

      service: z.string().optional(),

      cover: image(),
      coverAlt: z.string(),

      gallery: z
        .array(
          z.object({
            image: image(),
            alt: z.string(),
            // Etiqueta visible sobre la foto (p. ej. «Antes», «Taller»)
            caption: z.string().optional(),
            // Qué parte se conserva al recortar la miniatura
            position: z.enum(['center', 'top', 'bottom', 'left', 'right']).default('center'),
          }),
        )
        .default([]),
      // Portada vertical y galería en tres columnas, para trabajos con muchas fotos verticales
      coverRatio: z.enum(['landscape', 'portrait']).default('landscape'),
      galleryLayout: z.enum(['pairs', 'grid']).default('pairs'),
      // Preguntas frecuentes, debajo de la galería
      faqs: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),

      homePreview: z.boolean().default(false),
      featured: z.boolean().default(false),
      order: z.number().default(999),

      seoTitle: z.string().optional(),
    }),
});

const services = defineCollection({
  loader: glob({
    base: './src/content/services',
    pattern: '**/*.{md,mdx}',
  }),
  schema: ({ image }) =>
    z
      .object({
        type: z.enum(['service', 'service-location', 'service-specialty']),

        // Páginas de trabajos concretos (p. ej. bancadas, refuerzos) colgadas de un servicio
        specialtyKey: z
          .enum(['industrial_bases', 'structural_reinforcement', 'maintenance_repair'])
          .optional(),

        // Proyectos (carpeta en src/content/projects) que se muestran primero en la página
        featuredProjects: z.array(z.string()).default([]),

        serviceKey: z.enum([
          'welding',
          'metal_structures',
          'metalwork',
          'metal_furniture',
          'custom_parts',
        ]),

        locationKey: z.enum(['barcelona', 'maresme', 'valles', 'vilassar', 'mataro']).optional(),

        title: z.string(),
        internalTitle: z.string().optional(),
        // Nombre corto para los enlaces dentro de la tarjeta y del menú
        shortTitle: z.string().optional(),
        // Encabezado (h1) más largo que el nombre del menú
        heading: z.string().optional(),
        description: z.string(),
        // Texto más corto para la tarjeta y el menú
        cardDescription: z.string().optional(),
        localizedSlug: z.string(),

        featured: z.boolean().default(false),
        order: z.number().default(999),
        draft: z.boolean().default(false),

        coverImage: image(),
        coverAlt: z.string(),

        intro: z.string().optional(),

        approach: z.object({
          title: z.string(),
          items: z
            .array(
              z.object({
                title: z.string(),
                description: z.string(),
              }),
            )
            .optional()
            .default([]),
        }),

        localContext: z
          .object({
            title: z.string(),
            description: z.string(),
            points: z
              .array(
                z.object({
                  label: z.string(),
                  value: z.string(),
                }),
              )
              .optional()
              .default([]),
          })
          .optional(),

        // Título propio para la lista de trabajos (si falta, se usa el general)
        commonJobsTitle: z.string().optional(),

        commonJobs: z
          .array(
            z.object({
              title: z.string(),
              description: z.string(),
            }),
          )
          .optional()
          .default([]),

        faqs: z
          .array(
            z.object({
              question: z.string(),
              answer: z.string(),
            }),
          )
          .optional()
          .default([]),

        relatedServices: z.array(z.string()).default([]),
        relatedLocations: z.array(z.string()).default([]),

        cta: z
          .object({
            title: z.string().optional(),
            description: z.string().optional(),
          })
          .optional(),

        seoTitle: z.string().optional(),
        canonical: z.url().optional(),
        noindex: z.boolean().default(false),
      })
      .superRefine((data, ctx) => {
        if (data.type === 'service-location' && !data.locationKey) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['locationKey'],
            message: 'locationKey is required when type is service-location',
          });
        }

        if (data.type === 'service-specialty' && !data.specialtyKey) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['specialtyKey'],
            message: 'specialtyKey is required when type is service-specialty',
          });
        }

        if (data.type === 'service' && data.locationKey) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['locationKey'],
            message: 'locationKey should only be used for service-location pages',
          });
        }
      }),
});

const testimonials = defineCollection({
  loader: glob({
    base: './src/content/testimonials',
    pattern: '**/*.{md,mdx}',
  }),
  schema: z.object({
    name: z.string(),
    initials: z.string().min(1).max(3),

    location: z.string().optional(),

    rating: z.number().min(1).max(5).default(5),
    source: z.enum(['google']).default('google'),
    sourceUrl: z.url().optional(),

    featured: z.boolean().default(false),
    order: z.number().default(999),
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  legal,
  blog,
  projects,
  services,
  testimonials,
};
