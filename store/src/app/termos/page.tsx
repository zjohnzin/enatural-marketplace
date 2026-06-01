import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Termos de Utilização | GE Naturais',
  description:
    'Termos de Utilização da plataforma GE Naturais. Leia antes de utilizar os nossos serviços.',
  robots: 'noindex',
}

export default function TermosPage() {
  return (
    <article className="py-10 lg:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <header className="mb-10">
          <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-wider text-terracotta mb-2">
            Legal
          </span>
          <h1 className="font-display text-3xl sm:text-4xl text-green-900 tracking-tight mb-3">
            Termos de Utilização
          </h1>
          <p className="text-sm text-green-700/60">
            Última atualização: março de 2026
          </p>
          <div className="section-divider mt-6">
            <svg
              className="w-4 h-4 text-green-400"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
            </svg>
          </div>
        </header>

        {/* Content */}
        <div className="space-y-8 text-green-900/80 leading-relaxed">
          <p>
            Bem-vindo à <strong className="text-green-900">GE Naturais</strong>. Ao aceder ou
            utilizar o nosso site, concorda com os presentes Termos de Utilização. Leia
            com atenção antes de utilizar os nossos conteúdos e canais de contacto.
          </p>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              1. Aceitação dos termos
            </h2>
            <p>
              A utilização da plataforma GE Naturais (site, aplicação e serviços
              relacionados) implica a aceitação integral destes Termos. Se não
              concordar com alguma cláusula, não utilize o serviço.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              2. Sobre a plataforma
            </h2>
            <p>
              A GE Naturais opera como um e-commerce de produtos naturais,
              biológicos e suplementos. O site oferece catálogo digital, checkout
              através da plataforma Yampi e apoio por canais externos como
              WhatsApp.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              3. Registo e comunicações
            </h2>
            <p>
              O registo na newsletter e os restantes formulários do site devem ser
              utilizados com informações verdadeiras e atualizadas.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              4. Responsabilidades do utilizador
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Fornecer informações corretas ao entrar em contacto connosco ou ao
                registar-se em formulários do site;
              </li>
              <li>Utilizar a plataforma apenas para fins lícitos;</li>
              <li>
                Não tentar comprometer a segurança, disponibilidade ou
                integridade do site;
              </li>
              <li>
                Não utilizar os nossos canais para spam, fraude ou conteúdo ilícito.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              5. Conteúdo e disponibilidade
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                As informações, preços, disponibilidade e imagens apresentados no
                catálogo podem ser atualizados, corrigidos ou removidos a
                qualquer momento;
              </li>
              <li>
                Nem toda a montra ou chamada promocional representa uma oferta
                transacional imediata no próprio site;
              </li>
              <li>
                A GE Naturais procura manter o conteúdo atualizado, mas não
                garante a ausência de erros tipográficos, visuais ou temporários.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              6. Condutas proibidas
            </h2>
            <p className="mb-3">É proibido:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Utilizar a plataforma para atividades ilegais ou fraudulentas;
              </li>
              <li>
                Fazer declarações falsas sobre si próprio ou sobre pedidos
                enviados pelos canais de contacto;
              </li>
              <li>
                Realizar engenharia inversa, scraping ou ataques à plataforma.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              7. Apoio ao cliente e etapas comerciais
            </h2>
            <p>
              Quando houver interesse num produto, a compra é realizada através do
              checkout Yampi. A continuidade do apoio pode ocorrer através de
              canais externos indicados pela GE Naturais, como o WhatsApp.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              8. Cancelamentos e devoluções
            </h2>
            <p>
              De acordo com o Decreto-Lei n.º 24/2014 (contratos celebrados à
              distância), o consumidor dispõe do direito de livre resolução,
              podendo resolver o contrato no prazo de 14 dias seguidos a contar
              da receção do produto, sem necessidade de indicar qualquer motivo.
              As políticas detalhadas de cancelamento, troca ou devolução devem
              ser confirmadas no canal de apoio ao cliente.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              9. Propriedade intelectual
            </h2>
            <p>
              Todos os elementos do site (marca, layout, textos e imagens
              desenvolvidos pela GE Naturais) são protegidos por direitos de
              autor. O conteúdo enviado por vendedores (fotografias de produtos,
              descrições) permanece propriedade do vendedor, que concede à GE
              Naturais uma licença não exclusiva para o apresentar na plataforma.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              10. Limitação de responsabilidade
            </h2>
            <p>
              A GE Naturais não se responsabiliza por indisponibilidades
              temporárias de Internet, falhas de serviços de terceiros, decisões
              tomadas com base em conteúdo desatualizado não confirmado junto do
              apoio ao cliente, ou pela utilização indevida da plataforma pelo
              utilizador.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              11. Alterações nos termos
            </h2>
            <p>
              Podemos alterar estes Termos a qualquer momento. Notificaremos os
              utilizadores registados por e-mail em caso de alterações relevantes.
              A utilização continuada da plataforma após a notificação implica a
              aceitação das alterações.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              12. Foro e lei aplicável
            </h2>
            <p>
              Estes Termos são regidos pela lei portuguesa, designadamente pela
              legislação de defesa do consumidor em vigor em Portugal. Para a
              resolução de eventuais conflitos é competente o foro do tribunal da
              comarca de Lisboa, Portugal, sem prejuízo dos direitos do
              consumidor. O consumidor pode ainda apresentar reclamações através
              do Livro de Reclamações eletrónico, disponível em{' '}
              <a
                href="https://www.livroreclamacoes.pt"
                className="text-green-600 underline underline-offset-2 hover:text-green-700 transition-colors"
              >
                www.livroreclamacoes.pt
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              13. Contacto
            </h2>
            <p>
              GE Naturais —{' '}
              <a
                href="mailto:contacto@realdesign.tech"
                className="text-green-600 underline underline-offset-2 hover:text-green-700 transition-colors"
              >
                contacto@realdesign.tech
              </a>
              <br />
              WhatsApp:{' '}
              <a
                href="https://wa.me/351926585686"
                className="text-green-600 underline underline-offset-2 hover:text-green-700 transition-colors"
              >
                +351 926 585 686
              </a>
            </p>
          </section>
        </div>

        {/* Footer Links */}
        <div className="mt-12 pt-8 border-t border-green-100 flex flex-col sm:flex-row items-center gap-4 text-sm text-green-700/60">
          <Link
            href="/"
            className="hover:text-green-700 transition-colors underline underline-offset-2"
          >
            Voltar para o site
          </Link>
          <span className="hidden sm:inline">|</span>
          <Link
            href="/privacidade"
            className="hover:text-green-700 transition-colors underline underline-offset-2"
          >
            Política de Privacidade
          </Link>
        </div>
      </div>
    </article>
  )
}
