import { useState } from 'react';

export const useForm = () => {
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!values.name.trim()) newErrors.name = 'İsim gerekli';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email) {
      newErrors.email = 'E-posta gerekli';
    } else if (!emailRegex.test(values.email)) {
      newErrors.email = 'Geçerli bir e-posta giriniz';
    }

    if (!values.message) newErrors.message = 'Mesaj gerekli';
    return newErrors;
  };

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500)); // Fake API
    setIsSubmitting(false);
    setIsSuccess(true);
    setValues({ name: '', email: '', message: '' });
  };

  return { values, errors, isSubmitting, isSuccess, setIsSuccess, handleChange, handleSubmit };
};