"use client"

import { useState } from "react"
import { FormWrapper, Form, FormTitle, FormGroup, Label, Input, Textarea, SubmitButton, SuccessMessage } from "./style"

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Здесь будет логика отправки формы
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: "", email: "", phone: "", message: "" })
    }, 3000)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <FormWrapper>
      <FormTitle>Свяжитесь с нами</FormTitle>
      <Form onSubmit={handleSubmit}>
        <FormGroup>
          <Label htmlFor="name">Имя *</Label>
          <Input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
        </FormGroup>

        <FormGroup>
          <Label htmlFor="email">Email *</Label>
          <Input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
        </FormGroup>

        <FormGroup>
          <Label htmlFor="phone">Телефон</Label>
          <Input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} />
        </FormGroup>

        <FormGroup>
          <Label htmlFor="message">Сообщение *</Label>
          <Textarea id="message" name="message" rows={6} value={formData.message} onChange={handleChange} required />
        </FormGroup>

        <SubmitButton type="submit">Отправить сообщение</SubmitButton>

        {submitted && <SuccessMessage>Сообщение успешно отправлено!</SuccessMessage>}
      </Form>
    </FormWrapper>
  )
}
