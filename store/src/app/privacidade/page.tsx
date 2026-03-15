import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Politica de Privacidade | Ge Naturais',
  description:
    'Saiba como a GE Naturais trata e protege seus dados pessoais, em conformidade com a LGPD.',
  robots: 'noindex',
}

export default function PrivacidadePage() {
  return (
    <article className="py-10 lg:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <header className="mb-10">
          <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-wider text-terracotta mb-2">
            Legal
          </span>
          <h1 className="font-display text-3xl sm:text-4xl text-green-900 tracking-tight mb-3">
            Politica de Privacidade
          </h1>
          <p className="text-sm text-green-700/60">
            Ultima atualizacao: marco de 2026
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
            A <strong className="text-green-900">GE Naturais</strong> (&quot;nos&quot;, &quot;nosso&quot;) esta
            comprometida com a privacidade e a protecao dos seus dados pessoais,
            em conformidade com a Lei Geral de Protecao de Dados (Lei n. 13.709/2018 -- LGPD).
          </p>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              1. Dados que coletamos
            </h2>
            <p className="mb-3">
              Coletamos os seguintes tipos de dados ao utilizar nossa plataforma:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Dados fornecidos voluntariamente:</strong> nome, e-mail e
                conteudo da mensagem quando voce entra em contato conosco ou se
                cadastra para receber novidades.
              </li>
              <li>
                <strong>Dados de navegacao:</strong> endereco IP, tipo de
                dispositivo, paginas visitadas e interacoes basicas com o site,
                inclusive por cookies essenciais.
              </li>
              <li>
                <strong>Dados de preferencia:</strong> respostas ao banner de
                cookies e interesses demonstrados por interacoes no catalogo.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              2. Finalidade do tratamento
            </h2>
            <p className="mb-3">Utilizamos seus dados para:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Responder solicitacoes enviadas por canais de contato e
                atendimento;
              </li>
              <li>
                Enviar comunicacoes de marketing e novidades, somente com seu
                consentimento;
              </li>
              <li>
                Melhorar a experiencia de navegacao, desempenho e usabilidade do
                site;
              </li>
              <li>Cumprir obrigacoes legais e regulatorias aplicaveis;</li>
              <li>
                Prevenir abusos e reforcar a seguranca da navegacao.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              3. Base legal
            </h2>
            <p>
              O tratamento dos seus dados e fundamentado em: (a) consentimento --
              envio de newsletter e cookies opcionais; (b) interesse legitimo --
              seguranca, prevencao de abusos e melhoria da navegacao; (c)
              cumprimento de obrigacao legal, quando aplicavel.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              4. Compartilhamento de dados
            </h2>
            <p className="mb-3">Seus dados podem ser compartilhados com:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Provedores de hospedagem e infraestrutura necessarios para manter
                o site disponivel;
              </li>
              <li>
                Ferramentas de analise e desempenho, quando ativadas com seu
                consentimento;
              </li>
              <li>
                Plataformas de contato, quando voce escolhe iniciar atendimento
                por canais externos como WhatsApp;
              </li>
              <li>Autoridades governamentais, quando exigido por lei.</li>
            </ul>
            <p className="mt-3 font-medium text-green-900">
              Nao vendemos seus dados pessoais a terceiros.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              5. Cookies
            </h2>
            <p>
              Utilizamos cookies essenciais para funcionamento basico do site e,
              quando autorizado, cookies de desempenho para entender como a
              navegacao acontece. Voce pode gerenciar suas preferencias pelo
              banner exibido em sua primeira visita ou limpando os dados do
              navegador.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              6. Retencao de dados
            </h2>
            <p>
              Mantemos seus dados pelo tempo necessario para cumprir as
              finalidades descritas ou conforme exigido por lei. Dados de
              marketing sao removidos ou anonimizados quando voce solicita
              descadastro. Logs tecnicos e preferencias de navegacao sao mantidos
              apenas pelo periodo razoavel para operacao e seguranca do site.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              7. Seus direitos (LGPD, Art. 18)
            </h2>
            <p className="mb-3">Voce tem direito a:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Confirmar a existencia de tratamento dos seus dados;</li>
              <li>Acessar seus dados;</li>
              <li>
                Corrigir dados incompletos, inexatos ou desatualizados;
              </li>
              <li>
                Solicitar anonimizacao, bloqueio ou eliminacao de dados
                desnecessarios;
              </li>
              <li>Solicitar a portabilidade dos dados;</li>
              <li>Revogar o consentimento a qualquer momento;</li>
              <li>Opor-se ao tratamento que viole a LGPD.</li>
            </ul>
            <p className="mt-3">
              Para exercer seus direitos, entre em contato pelo e-mail abaixo.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              8. Encarregado de Protecao de Dados (DPO)
            </h2>
            <p>
              Nosso DPO pode ser contactado pelo e-mail:{' '}
              <a
                href="mailto:privacidade@genaturais.com.br"
                className="text-green-600 underline underline-offset-2 hover:text-green-700 transition-colors"
              >
                privacidade@genaturais.com.br
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              9. Alteracoes nesta politica
            </h2>
            <p>
              Podemos atualizar esta politica periodicamente. Em caso de
              alteracoes materiais, notificaremos por e-mail ou via banner no
              site. O uso continuado da plataforma apos as alteracoes implica
              aceitacao da nova versao.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              10. Contato
            </h2>
            <p>
              GE Naturais --{' '}
              <a
                href="mailto:privacidade@genaturais.com.br"
                className="text-green-600 underline underline-offset-2 hover:text-green-700 transition-colors"
              >
                privacidade@genaturais.com.br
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
            href="/termos"
            className="hover:text-green-700 transition-colors underline underline-offset-2"
          >
            Termos de Uso
          </Link>
        </div>
      </div>
    </article>
  )
}
