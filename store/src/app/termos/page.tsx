import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Termos de Uso | GE Naturais',
  description:
    'Termos de Uso da plataforma GE Naturais. Leia antes de utilizar nossos serviços.',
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
            Termos de Uso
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
            Bem-vindo à <strong className="text-green-900">GE Naturais</strong>. Ao acessar ou
            usar nosso site, você concorda com os presentes Termos de Uso. Leia
            com atenção antes de utilizar nossos conteúdos e canais de contato.
          </p>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              1. Aceitação dos termos
            </h2>
            <p>
              O uso da plataforma GE Naturais (site, aplicativo e serviços
              relacionados) implica a aceitação integral destes Termos. Se você
              não concordar com alguma cláusula, não utilize o serviço.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              2. Sobre a plataforma
            </h2>
            <p>
              A GE Naturais opera como um e-commerce de produtos naturais,
              orgânicos e suplementos. O site oferece catálogo digital, checkout
              via plataforma Yampi e atendimento por canais externos como
              WhatsApp.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              3. Cadastro e comunicações
            </h2>
            <p>
              O cadastro de newsletter e demais formulários do site devem ser
              utilizados com informações verdadeiras e atualizadas.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              4. Responsabilidades do usuário
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Fornecer informações corretas ao entrar em contato conosco ou se
                cadastrar em formulários do site;
              </li>
              <li>Usar a plataforma apenas para fins lícitos;</li>
              <li>
                Não tentar comprometer a segurança, disponibilidade ou
                integridade do site;
              </li>
              <li>
                Não usar nossos canais para spam, fraude ou conteúdo ilícito.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              5. Conteúdo e disponibilidade
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                As informações, preços, disponibilidade e imagens exibidos no
                catálogo podem ser atualizados, corrigidos ou removidos a
                qualquer momento;
              </li>
              <li>
                Nem toda vitrine ou chamada promocional representa oferta
                transacional imediata no próprio site;
              </li>
              <li>
                A GE Naturais busca manter o conteúdo atualizado, mas não
                garante ausência de erros tipográficos, visuais ou temporários.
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
                Usar a plataforma para atividades ilegais ou fraudulentas;
              </li>
              <li>
                Fazer declarações falsas sobre si mesmo ou sobre solicitações
                enviadas pelos canais de contato;
              </li>
              <li>
                Realizar engenharia reversa, scraping ou ataques à plataforma.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              7. Atendimento e etapas comerciais
            </h2>
            <p>
              Quando houver interesse em um produto, a compra é realizada via
              checkout Yampi. A continuidade do atendimento pode acontecer por
              canais externos informados pela GE Naturais, como WhatsApp.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              8. Cancelamentos e devoluções
            </h2>
            <p>
              De acordo com o Código de Defesa do Consumidor (Art. 49), o
              consumidor pode desistir da compra em até 7 dias corridos após o
              recebimento do produto. Políticas detalhadas de cancelamento, troca
              ou devolução devem ser confirmadas no canal de atendimento.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              9. Propriedade intelectual
            </h2>
            <p>
              Todos os elementos do site (marca, layout, textos e imagens
              desenvolvidos pela GE Naturais) são protegidos por direitos
              autorais. O conteúdo enviado por vendedores (fotos de produtos,
              descrições) permanece de propriedade do vendedor, que concede à GE
              Naturais licença não exclusiva para exibi-lo na plataforma.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              10. Limitação de responsabilidade
            </h2>
            <p>
              A GE Naturais não se responsabiliza por indisponibilidades
              temporárias de internet, falhas de serviços de terceiros, decisões
              tomadas com base em conteúdo desatualizado não confirmado em
              atendimento, ou uso indevido da plataforma pelo usuário.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              11. Alterações nos termos
            </h2>
            <p>
              Podemos alterar estes Termos a qualquer momento. Notificaremos
              usuários cadastrados por e-mail em caso de mudanças relevantes. O
              uso continuado da plataforma após a notificação implica aceitação
              das alterações.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              12. Foro e lei aplicável
            </h2>
            <p>
              Estes Termos são regidos pelas leis da República Federativa do
              Brasil. Fica eleito o foro da Comarca de Brasília/DF para dirimir
              eventuais conflitos, com renúncia a qualquer outro, por mais
              privilegiado que seja.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              13. Contato
            </h2>
            <p>
              GE Naturais —{' '}
              <a
                href="mailto:contato@genaturais.com.br"
                className="text-green-600 underline underline-offset-2 hover:text-green-700 transition-colors"
              >
                contato@genaturais.com.br
              </a>
              <br />
              WhatsApp:{' '}
              <a
                href="https://wa.me/5561982306759"
                className="text-green-600 underline underline-offset-2 hover:text-green-700 transition-colors"
              >
                +55 61 98230-6759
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
