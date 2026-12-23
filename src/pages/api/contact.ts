export const prerender = false;

import { getSafeImage } from '@lib/security/safe-image';
import type { APIRoute } from 'astro';
import { Resend } from 'resend';

const resend = new Resend(import.meta.env.RESEND_API_KEY);

const MAX_FILES = 4;
const MAX_TOTAL_SIZE_MB = 10;

const MAX_FIELD_LENGTHS = {
  name: 100,
  company: 150,
  companyType: 100,
  location: 150,
  phone: 40,
  email: 150,
  message: 3000,
  measurements: 1000,
  installationPlace: 100,
  service: 150,
};

const MAX_ACCESS_CONDITIONS = 10;
const MAX_ACCESS_CONDITION_LENGTH = 150;

// El asunto del correo va en una sola línea, sin caracteres de control
const toSingleLine = (value: string) => value.replace(/[\p{Cc}\p{Cf}\s]+/gu, ' ').trim();

export const POST: APIRoute = async ({ request }) => {
  // Basic check for required environment variables
  const contactFromEmail = import.meta.env.CONTACT_FROM_EMAIL;
  const contactToEmail = import.meta.env.CONTACT_TO_EMAIL;

  if (!contactFromEmail || !contactToEmail || !import.meta.env.RESEND_API_KEY) {
    console.error('Missing email environment variables');

    return Response.json({ error: 'Email configuration error' }, { status: 500 });
  }

  // Parse form data and validate fields
  let formData: FormData;

  try {
    formData = await request.formData();
  } catch {
    return Response.json({ error: 'Invalid form data' }, { status: 400 });
  }

  // Check honeypot field to prevent spam
  const website = formData.get('website')?.toString().trim();

  if (website) {
    return Response.json({ ok: true }, { status: 200 });
  }

  // Check privacy policy acceptance
  const privacyAccepted = formData.get('privacy')?.toString() === 'accepted';

  if (!privacyAccepted) {
    return Response.json({ error: 'Privacy policy not accepted' }, { status: 400 });
  }

  // Real validation of form fields

  const name = formData.get('name')?.toString().trim() ?? '';
  const location = formData.get('location')?.toString().trim() ?? '';
  const phone = formData.get('phone')?.toString().trim() ?? '';

  const isValidPhone = (value: string) => {
    const normalized = value.replace(/[\s()-]/g, '');

    return /^\+?[0-9]{7,15}$/.test(normalized);
  };

  if (!isValidPhone(phone)) {
    return Response.json({ error: 'Invalid phone' }, { status: 400 });
  }

  const email = formData.get('email')?.toString().trim() ?? '';

  const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  if (email && !isValidEmail(email)) {
    return Response.json({ error: 'Invalid email' }, { status: 400 });
  }

  const message = formData.get('message')?.toString().trim() ?? '';

  const clientType = formData.get('client_type')?.toString() ?? '';

  if (clientType !== 'Particular' && clientType !== 'Empresa') {
    return Response.json({ error: 'Missing client type' }, { status: 400 });
  }

  const isBusiness = clientType === 'Empresa';
  const company = isBusiness ? (formData.get('company')?.toString().trim() ?? '') : '';

  if (isBusiness && !company) {
    return Response.json({ error: 'Missing company' }, { status: 400 });
  }

  const selectedCompanyType = isBusiness
    ? (formData.get('company_type')?.toString().trim() ?? '')
    : '';
  const customCompanyType = formData.get('company_type_other')?.toString().trim() ?? '';
  const companyType = selectedCompanyType === 'Otro' ? customCompanyType : selectedCompanyType;

  if (isBusiness && !companyType) {
    return Response.json({ error: 'Missing company type' }, { status: 400 });
  }

  if (!name || !location || !phone || !message) {
    return Response.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const selectedService = formData.get('service')?.toString() ?? '';
  const customService = formData.get('service_other')?.toString().trim() ?? '';
  const service = selectedService === 'Otro' && customService ? customService : selectedService;

  if (!service) {
    return Response.json({ error: 'Missing service' }, { status: 400 });
  }

  if (selectedService === 'Otro' && !customService) {
    return Response.json({ error: 'Missing custom service' }, { status: 400 });
  }

  const accessConditions = formData
    .getAll('access')
    .slice(0, MAX_ACCESS_CONDITIONS)
    .map((value) => toSingleLine(String(value)).slice(0, MAX_ACCESS_CONDITION_LENGTH));

  const measurements = formData.get('measurements')?.toString().trim() ?? '';

  const installationPlace = formData.get('installation_place')?.toString().trim() ?? '';

  if (
    name.length > MAX_FIELD_LENGTHS.name ||
    company.length > MAX_FIELD_LENGTHS.company ||
    companyType.length > MAX_FIELD_LENGTHS.companyType ||
    location.length > MAX_FIELD_LENGTHS.location ||
    phone.length > MAX_FIELD_LENGTHS.phone ||
    email.length > MAX_FIELD_LENGTHS.email ||
    message.length > MAX_FIELD_LENGTHS.message ||
    measurements.length > MAX_FIELD_LENGTHS.measurements ||
    installationPlace.length > MAX_FIELD_LENGTHS.installationPlace ||
    service.length > MAX_FIELD_LENGTHS.service
  ) {
    return Response.json({ error: 'Field too long' }, { status: 400 });
  }

  const files = formData
    .getAll('files')
    .filter((file): file is File => file instanceof File && file.size > 0);

  const totalSize = files.reduce((sum, file) => sum + file.size, 0);

  if (files.length > MAX_FILES) {
    return Response.json({ error: 'Too many files' }, { status: 400 });
  }

  if (totalSize > MAX_TOTAL_SIZE_MB * 1024 * 1024) {
    return Response.json(
      {
        error: 'Files too large',
      },
      {
        status: 400,
      },
    );
  }

  // Solo pasan los archivos que son una imagen de verdad. Los demás se descartan sin perder la
  // solicitud. El nombre original no se usa: cada foto lleva uno nuevo según su formato real.
  const images = (
    await Promise.all(
      files.map(async (file) => getSafeImage(Buffer.from(await file.arrayBuffer()))),
    )
  ).filter((image) => image !== null);

  const discardedFiles = files.length - images.length;

  const submittedAt = new Date().toLocaleString('es-ES', {
    dateStyle: 'full',
    timeStyle: 'short',
    timeZone: 'Europe/Madrid',
  });

  // Construct email content
  const emailMessage = `
Nueva solicitud de presupuesto desde la web

Fecha:
${submittedAt}

Tipo de cliente: ${clientType}${isBusiness ? `\nEmpresa: ${company}\nTipo de empresa: ${companyType}` : ''}
Nombre: ${name}
Ubicación: ${location}
Teléfono: ${phone}
Email: ${email || 'No indicado'}

Servicio:
${service || 'No indicado'}

Mensaje:
${message}

Medidas:
${measurements || 'No indicado'}

Lugar de instalación:
${installationPlace || 'No indicado'}

Condiciones de acceso:
${accessConditions.length ? accessConditions.map((x) => `- ${x}`).join('\n') : 'No indicado'}
${
  discardedFiles > 0
    ? `\nAVISO DE SEGURIDAD:\nSe han descartado ${discardedFiles} archivo(s) adjuntos porque no eran imágenes válidas.\n`
    : ''
}`.trim();

  const attachments = images.map((image, index) => ({
    filename: `foto-${index + 1}.${image.extension}`,
    content: image.bytes.toString('base64'),
    contentType: image.contentType,
  }));

  // Send email using Resend
  const { error } = await resend.emails.send({
    from: contactFromEmail,
    to: [contactToEmail],
    subject: toSingleLine(
      isBusiness
        ? `[Web Empresa] ${companyType} · ${company} - ${service} (${name})`
        : `[Web Particular] ${service} - ${name}`,
    ),
    text: emailMessage,
    replyTo: email || undefined,
    attachments: attachments.length > 0 ? attachments : undefined,
  });

  // Log error if email sending fails
  if (error) {
    console.error(error);
    return Response.json({ error: 'Email send failed' }, { status: 500 });
  }

  // Return success response
  return Response.json({ ok: true }, { status: 200 });
};
