import emailjs from 'emailjs-com';

// Configuration EmailJS (à remplacer par vos identifiants)
const SERVICE_ID = 'YOUR_SERVICE_ID';
const TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const USER_ID = 'YOUR_USER_ID';

export const sendEmail = async (formData) => {
  try {
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject || 'Nouveau message depuis le portfolio',
      message: formData.message,
      to_name: 'Avimora'
    };

    const response = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      templateParams,
      USER_ID
    );

    return {
      success: true,
      message: 'Message envoyé avec succès !',
      data: response
    };
  } catch (error) {
    console.error('Erreur lors de l\'envoi:', error);
    return {
      success: false,
      message: 'Erreur lors de l\'envoi du message. Veuillez réessayer.',
      error
    };
  }
};

// Validation du formulaire
export const validateContactForm = (formData) => {
  const errors = {};

  if (!formData.name || formData.name.trim().length < 2) {
    errors.name = 'Le nom doit contenir au moins 2 caractères';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formData.email || !emailRegex.test(formData.email)) {
    errors.email = 'Email invalide';
  }

  if (!formData.message || formData.message.trim().length < 10) {
    errors.message = 'Le message doit contenir au moins 10 caractères';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};