import Header from "@/src/components/layout/Header/Header"
import Footer from "@/src/components/layout/Footer/Footer"
import CategoryHero from "@/src/components/blocks/CategoryHero/CategoryHero"
import ContactInfo from "@/src/components/blocks/ContactInfo/ContactInfo"
import ContactForm from "@/src/components/blocks/ContactForm/ContactForm"

export default function ContactsPage() {
  return (
    <>
      <Header />
      <main>
        <CategoryHero title="Контакты" description="Мы всегда рады ответить на ваши вопросы и помочь с выбором" />
        <ContactInfo />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
