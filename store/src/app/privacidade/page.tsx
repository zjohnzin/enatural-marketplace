import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Política de Privacidade | GE Naturais',
  description:
    'Saiba como a GE Naturais trata e protege os seus dados pessoais, em conformidade com o RGPD.',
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
            em conformidade com o Regulamento Geral sobre a Proteção de Dados (Regulamento (UE) 2016/679 — RGPD).
          </p>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              1. Dados que recolhemos
            </h2>
            <p className="mb-3">
              Recolhemos os seguintes tipos de dados ao utilizar a nossa plataforma:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Dados fornecidos voluntariamente:</strong> nome, e-mail e
                conteúdo da mensagem quando entra em contacto connosco ou se
                regista para receber novidades.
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
            <p className="mb-3">Utilizamos os seus dados para:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Responder a solicitações enviadas por canais de contacto e
                atendimento;
              </li>
              <li>
                Enviar comunicações de marketing e novidades, apenas com o seu
                consentimento;
              </li>
              <li>
                Melhorar a experiência de navegação, desempenho e usabilidade do
                site;
              </li>
              <li>Cumprir obrigações legais e regulamentares aplicáveis;</li>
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
              O tratamento dos seus dados fundamenta-se em: (a) consentimento —
              envio de newsletter e cookies opcionais; (b) interesse legítimo —
              segurança, prevenção de abusos e melhoria da navegação; (c)
              cumprimento de obrigação legal, quando aplicável.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              4. Partilha de dados
            </h2>
            <p className="mb-3">Os seus dados podem ser partilhados com:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Fornecedores de alojamento e infraestrutura necessários para manter
                o site disponível;
              </li>
              <li>
                Ferramentas de análise e desempenho, quando ativadas com o seu
                consentimento;
              </li>
              <li>
                Plataformas de contacto, quando opta por iniciar atendimento
                por canais externos como o WhatsApp;
              </li>
              <li>Autoridades governamentais, quando exigido por lei.</li>
            </ul>
            <p className="mt-3 font-medium text-green-900">
              Não vendemos os seus dados pessoais a terceiros.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              5. Cookies
            </h2>
            <p>
              Utilizamos cookies essenciais para o funcionamento básico do site e,
              quando autorizado, cookies de desempenho para perceber como a
              navegação acontece. Pode gerir as suas preferências através do
              banner apresentado na sua primeira visita ou ao limpar os dados do
              navegador.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              6. Retenção de dados
            </h2>
            <p>
              Mantemos os seus dados pelo tempo necessário para cumprir as
              finalidades descritas ou conforme exigido por lei. Os dados de
              marketing são removidos ou anonimizados quando solicita o
              cancelamento da subscrição. Os registos técnicos e as preferências de
              navegação são mantidos apenas pelo período razoável para a operação e
              a segurança do site.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              7. Os seus direitos (RGPD, Artigos 15.º a 22.º)
            </h2>
            <p className="mb-3">Tem direito a:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Confirmar a existência de tratamento dos seus dados;</li>
              <li>Aceder aos seus dados;</li>
              <li>
                Retificar dados incompletos, inexatos ou desatualizados;
              </li>
              <li>
                Solicitar a limitação do tratamento ou o apagamento de dados
                desnecessários;
              </li>
              <li>Solicitar a portabilidade dos dados;</li>
              <li>Retirar o consentimento a qualquer momento;</li>
              <li>Opor-se ao tratamento que viole o RGPD.</li>
              <li>
                Apresentar reclamação à autoridade de controlo, a CNPD (Comissão
                Nacional de Proteção de Dados).
              </li>
            </ul>
            <p className="mt-3">
              Para exercer os seus direitos, entre em contacto pelo e-mail abaixo.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              8. Encarregado de Proteção de Dados (DPO)
            </h2>
            <p>
              O nosso DPO pode ser contactado pelo e-mail:{' '}
              <a
                href="mailto:privacidade@realdesign.tech"
                className="text-green-600 underline underline-offset-2 hover:text-green-700 transition-colors"
              >
                privacidade@realdesign.tech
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
              alterações substanciais, notificaremos por e-mail ou através de
              banner no site. A utilização continuada da plataforma após as
              alterações implica a aceitação da nova versão.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-green-900 mb-3">
              10. Contacto
            </h2>
            <p>
              GE Naturais —{' '}
              <a
                href="mailto:privacidade@realdesign.tech"
                className="text-green-600 underline underline-offset-2 hover:text-green-700 transition-colors"
              >
                privacidade@realdesign.tech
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
