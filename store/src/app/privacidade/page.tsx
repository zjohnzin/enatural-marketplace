import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Política de Privacidade | GE Naturais',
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
            Política de Privacidade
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
            A <strong className="text-green-900">GE Naturais</strong> (&quot;nós&quot;, &quot;nosso&quot;) está
            comprometida com a privacidade e a proteção dos seus dados pessoais,
            em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).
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
                conteúdo da mensagem quando você entra em contato conosco ou se
                cadastra para receber novidades.
              </li>
              <li>
                <strong>Dados de navegação:</strong> endereço IP, tipo de
                dispositivo, páginas visitadas e interações básicas com o site,
                inclusive por cookies essenciais.
              </li>
              <li>
                <strong>Dados de preferência:</strong> respostas ao banner de
                cookies e interesses demonstrados por interações no catálogo.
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
                Responder solicitações enviadas por canais de contato e
                atendimento;
              </li>
              <li>
                Enviar comunicações de marketing e novidades, somente com seu
                consentimento;
              </li>
              <li>
                Melhorar a experiência de navegação, desempenho e usabilidade do
                site;
              </li>
              <li>Cumprir obrigações legais e regulatórias aplicáveis;</li>
              <li>
                Prevenir abusos e reforçar a segurança da navegação.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              3. Base legal
            </h2>
            <p>
              O tratamento dos seus dados é fundamentado em: (a) consentimento —
              envio de newsletter e cookies opcionais; (b) interesse legítimo —
              segurança, prevenção de abusos e melhoria da navegação; (c)
              cumprimento de obrigação legal, quando aplicável.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              4. Compartilhamento de dados
            </h2>
            <p className="mb-3">Seus dados podem ser compartilhados com:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Provedores de hospedagem e infraestrutura necessários para manter
                o site disponível;
              </li>
              <li>
                Ferramentas de análise e desempenho, quando ativadas com seu
                consentimento;
              </li>
              <li>
                Plataformas de contato, quando você escolhe iniciar atendimento
                por canais externos como WhatsApp;
              </li>
              <li>Autoridades governamentais, quando exigido por lei.</li>
            </ul>
            <p className="mt-3 font-medium text-green-900">
              Não vendemos seus dados pessoais a terceiros.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              5. Cookies
            </h2>
            <p>
              Utilizamos cookies essenciais para funcionamento básico do site e,
              quando autorizado, cookies de desempenho para entender como a
              navegação acontece. Você pode gerenciar suas preferências pelo
              banner exibido em sua primeira visita ou limpando os dados do
              navegador.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              6. Retenção de dados
            </h2>
            <p>
              Mantemos seus dados pelo tempo necessário para cumprir as
              finalidades descritas ou conforme exigido por lei. Dados de
              marketing são removidos ou anonimizados quando você solicita
              descadastro. Logs técnicos e preferências de navegação são mantidos
              apenas pelo período razoável para operação e segurança do site.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              7. Seus direitos (LGPD, Art. 18)
            </h2>
            <p className="mb-3">Você tem direito a:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Confirmar a existência de tratamento dos seus dados;</li>
              <li>Acessar seus dados;</li>
              <li>
                Corrigir dados incompletos, inexatos ou desatualizados;
              </li>
              <li>
                Solicitar anonimização, bloqueio ou eliminação de dados
                desnecessários;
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
              8. Encarregado de Proteção de Dados (DPO)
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
              9. Alterações nesta política
            </h2>
            <p>
              Podemos atualizar esta política periodicamente. Em caso de
              alterações materiais, notificaremos por e-mail ou via banner no
              site. O uso continuado da plataforma após as alterações implica
              aceitação da nova versão.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              10. Contato
            </h2>
            <p>
              GE Naturais —{' '}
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
