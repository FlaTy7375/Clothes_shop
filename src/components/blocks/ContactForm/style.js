"use client"

import styled from "styled-components"

export const FormWrapper = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 0 2rem 5rem;
`

export const FormTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 400;
  text-align: center;
  margin-bottom: 3rem;
  letter-spacing: -0.02em;
  font-family: var(--font-heading), serif;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`

export const Label = styled.label`
  font-size: 0.9rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: #0a0a0a;
`

export const Input = styled.input`
  padding: 1rem;
  border: 1px solid #e5e5e5;
  background: white;
  font-size: 1rem;
  transition: border-color 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: #0a0a0a;
  }
`

export const Textarea = styled.textarea`
  padding: 1rem;
  border: 1px solid #e5e5e5;
  background: white;
  font-size: 1rem;
  font-family: inherit;
  resize: vertical;
  transition: border-color 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: #0a0a0a;
  }
`

export const SubmitButton = styled.button`
  padding: 1rem 3rem;
  background: #0a0a0a;
  color: white;
  border: 2px solid #0a0a0a;
  font-size: 0.95rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1rem;
  
  &:hover {
    background: white;
    color: #0a0a0a;
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`

export const SuccessMessage = styled.div`
  padding: 1rem;
  background: #e8f5e9;
  color: #2e7d32;
  text-align: center;
  font-size: 0.95rem;
  margin-top: 1rem;
`
