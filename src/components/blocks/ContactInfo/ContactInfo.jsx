"use client"

import { Mail, Phone, MapPin } from "lucide-react"
import { InfoWrapper, InfoCard, IconWrapper, InfoTitle, InfoText } from "./style"

export default function ContactInfo() {
  return (
    <InfoWrapper>
      <InfoCard>
        <IconWrapper>
          <Phone size={24} />
        </IconWrapper>
        <InfoTitle>Телефон</InfoTitle>
        <InfoText>+7 (495) 123-45-67</InfoText>
        <InfoText>Пн-Вс: 10:00 - 22:00</InfoText>
      </InfoCard>

      <InfoCard>
        <IconWrapper>
          <Mail size={24} />
        </IconWrapper>
        <InfoTitle>Email</InfoTitle>
        <InfoText>info@atelier-shop.ru</InfoText>
        <InfoText>support@atelier-shop.ru</InfoText>
      </InfoCard>

      <InfoCard>
        <IconWrapper>
          <MapPin size={24} />
        </IconWrapper>
        <InfoTitle>Адрес</InfoTitle>
        <InfoText>Москва, ул. Тверская, 10</InfoText>
        <InfoText>ТЦ "Европейский", 2 этаж</InfoText>
      </InfoCard>
    </InfoWrapper>
  )
}
