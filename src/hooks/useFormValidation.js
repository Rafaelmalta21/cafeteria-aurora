import { useState, useCallback } from 'react'

export function useFormValidation(initialValues = {}, validationRules = {}) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validateField = useCallback((name, value) => {
    const rules = validationRules[name]
    if (!rules) return null

    for (const rule of rules) {
      const error = rule(value, values)
      if (error) return error
    }
    return null
  }, [validationRules, values])

  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target
    const newValue = type === 'checkbox' ? checked : value
    
    setValues(prev => ({ ...prev, [name]: newValue }))
    
    // Valida em tempo real se já foi tocado
    if (touched[name]) {
      const error = validateField(name, newValue)
      setErrors(prev => ({ ...prev, [name]: error }))
    }
  }, [touched, validateField])

  const handleBlur = useCallback((e) => {
    const { name, value } = e.target
    setTouched(prev => ({ ...prev, [name]: true }))
    
    const error = validateField(name, value)
    setErrors(prev => ({ ...prev, [name]: error }))
  }, [validateField])

  const validateAll = useCallback(() => {
    const newErrors = {}
    let isValid = true

    Object.keys(validationRules).forEach(name => {
      const error = validateField(name, values[name])
      if (error) {
        newErrors[name] = error
        isValid = false
      }
    })

    setErrors(newErrors)
    setTouched(Object.keys(validationRules).reduce((acc, k) => ({ ...acc, [k]: true }), {}))
    return isValid
  }, [validationRules, values, validateField])

  const handleSubmit = useCallback((onSubmit) => (e) => {
    e.preventDefault()
    if (validateAll()) {
      setIsSubmitting(true)
      Promise.resolve(onSubmit(values)).finally(() => setIsSubmitting(false))
    }
  }, [validateAll, values])

  const reset = useCallback(() => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
    setIsSubmitting(false)
  }, [initialValues])

  const setFieldError = useCallback((name, error) => {
    setErrors(prev => ({ ...prev, [name]: error }))
  }, [])

  const setFieldValue = useCallback((name, value) => {
    setValues(prev => ({ ...prev, [name]: value }))
  }, [])

  return {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    validateAll,
    reset,
    setFieldError,
    setFieldValue,
    setValues,
    isValid: Object.keys(errors).length === 0 && Object.keys(touched).length > 0,
  }
}

// Regras de validação prontas
export const validators = {
  required: (message = 'Este campo é obrigatório') => (value) => 
    !value || (typeof value === 'string' && !value.trim()) ? message : null,

  email: (message = 'E-mail inválido') => (value) =>
    value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? message : null,

  minLength: (min, message) => (value) =>
    value && value.length < min ? message || `Mínimo ${min} caracteres` : null,

  maxLength: (max, message) => (value) =>
    value && value.length > max ? message || `Máximo ${max} caracteres` : null,

  min: (min, message) => (value) =>
    value !== '' && Number(value) < min ? message || `Valor mínimo: ${min}` : null,

  max: (max, message) => (value) =>
    value !== '' && Number(value) > max ? message || `Valor máximo: ${max}` : null,

  pattern: (regex, message = 'Formato inválido') => (value) =>
    value && !regex.test(value) ? message : null,

  match: (fieldName, message = 'Os campos não coincidem') => (value, allValues) =>
    value !== allValues[fieldName] ? message : null,

  cpf: (message = 'CPF inválido') => (value) => {
    if (!value) return null
    const cpf = value.replace(/\D/g, '')
    if (cpf.length !== 11) return message
    if (/^(\d)\1+$/.test(cpf)) return message
    let sum = 0
    for (let i = 0; i < 9; i++) sum += parseInt(cpf[i]) * (10 - i)
    let rev = (sum * 10) % 11
    if (rev === 10 || rev === 11) rev = 0
    if (rev !== parseInt(cpf[9])) return message
    sum = 0
    for (let i = 0; i < 10; i++) sum += parseInt(cpf[i]) * (11 - i)
    rev = (sum * 10) % 11
    if (rev === 10 || rev === 11) rev = 0
    if (rev !== parseInt(cpf[10])) return message
    return null
  },

  phone: (message = 'Telefone inválido') => (value) =>
    value && !/^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/.test(value.replace(/\D/g, '')) ? message : null,
}