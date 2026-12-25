import React, { useEffect, useState } from 'react'

const documents = {
  'privacidade': {
    title: 'Política de Privacidade',
    sections: [
      ['', [
        'Sua privacidade é fundamental e importante para nós. Esta política de privacidade explica os processos de dados pessoais da COMPSIM, como a COMPSIM os processa e para que fins.',
        'A COMPSIM oferece uma ampla variedade de produtos e serviços, incluindo soluções educacionais e corporativas usadas para difundir conhecimento nos mais diferentes cenários, objetivos e necessidades. As referências aos produtos desenvolvidos pela COMPSIM nesta instrução incluem sites, aplicativos e simuladores.',
        'Leia os detalhes específicos dos produtos nesta política de privacidade, a qual fornece informações adicionais relevantes. Essa política se aplica às interações da COMPSIM com você e aos produtos e serviços listados abaixo, além de outros produtos que exibem esta política.',
      ]],
      ['Dados pessoais que coletamos', [
        'A COMPSIM coleta dados de nossos usuários, por meio de nossas interações e de nossos produtos. O fornecimento de alguns desses dados é feito diretamente, enquanto outros são obtidos durante coleta de dados, uso e experiências com nossos produtos e serviços. Os dados que coletamos dependem do contexto de suas interações com a COMPSIM e as opções que você determina, incluindo as suas configurações de privacidade e os produtos e recursos que você usa.',
        'Existem opções quando se trata do produto ou serviço que você usa e os dados que compartilha. Quando pedimos que forneça os seus dados pessoais, você pode recusar. Muitos dos nossos produtos exigem alguns dados pessoais para que o serviço seja oferecido. Caso você opte por não disponibilizar os dados necessários para o fornecimento de um produto ou recurso, você não poderá usar tal produto ou recurso.',
      ]],
      ['Medição de visitas neste site', [
        'Com sua autorização, este site usa o Google Analytics para medir visitas e interações. Você pode aceitar, recusar ou alterar sua escolha em Preferências de privacidade, no rodapé.',
        'Os eventos de medição do assistente registram sua abertura e a seleção de sugestões, sem incluir o texto digitado na conversa.',
      ]],
      ['Cookies', [
        'Cookies são arquivos de texto pequenos colocados em seu dispositivo para armazenar dados que podem ser lembrados por um servidor Web no domínio que colocou o cookie. Nós usamos cookies e tecnologias semelhantes para armazenar e respeitar suas preferências e configurações, permitir que você faça login, fornecer publicidade baseada em interesses, combater fraudes, analisar o desempenho de nossos produtos e atender a outras finalidades legítimas.',
        'Os aplicativos da COMPSIM usam identificadores adicionais como ID de anúncio no Windows descrito na seção ID de anúncio desta política de privacidade para finalidades semelhantes.',
        'Você tem uma variedade de ferramentas para controlar os dados coletados por cookies e tecnologias semelhantes. Por exemplo, você pode usar os controles no seu navegador da Internet para limitar como os sites que você visita podem usar cookies e retirar o seu consentimento limpando ou bloqueando os cookies.',
      ]],
    ],
  },
  'termos-de-uso': {
    title: 'Termos e Condições de Uso',
    sections: [
      ['Introdução', [
        'Obrigado por acessar o site da COMPSIM Treinamentos! Aqui buscamos criar experiências de aprendizado. Queremos que todos que acessem nosso site se sintam especiais. Nós da COMPSIM colocamos em prática nossos princípios, nossas prioridades e nossa missão na busca do desenvolvimento do conhecimento.',
        'Através deste documento (“Termos de Uso” ou “Termos”), você terá acesso a informações gerais sobre a sua interação com a plataforma da COMPSIM (“Plataforma”) e a utilização dos serviços disponibilizados pela COMPSIM. Recomendamos que você leia atentamente estes Termos de Uso.',
        '1.1. É preciso que você siga nossos Termos de Uso e conheça nossa Política de Privacidade para navegar na Plataforma da COMPSIM e utilizar nossas Soluções, tendo em vista que essas atividades implicam no tratamento dos seus dados pessoais..',
        '1.1.1 A Política de Privacidade estabelece informações sobre as condições em que a COMPSIM realiza o tratamento dos seus dados pessoais durante o oferecimento da sua Plataforma, Produtos e dos Serviços, bem como informações sobre os seus direitos enquanto titular desses dados.',
        '1.1.2 A Política de Privacidade também integra estes Termos de Uso e deverá ser lida com atenção e consentida por você como requisito para a utilização da Plataforma, Produtos e dos Serviços da COMPSIM.',
        '1.1.3. Estes Termos se aplicam a todas as marcas, produtos e serviços da COMPSIM, os quais não têm políticas de privacidade separadas e estão vinculados a esta Política.',
        '1.2. Os Produtos e Serviços oferecidos pela COMPSIM são fornecidos pela COMPSIM Treinamento Ltda., CNPJ nº 10.613.397/0001-40, titular da propriedade intelectual sobre software, website, aplicativos, conteúdos e demais ativos digitais ou não, relacionados à Plataforma, Produtos e aos Serviços.',
        '1.3. A COMPSIM é uma empresa que visa licenciar o uso de seu software, website, aplicativos, conteúdos e demais ativos de propriedade intelectual, fornecendo soluções para o desenvolvimento de profissionais e alunos em ambientes corporativos e educacionais, facilitando e consolidando oportunidades de aprendizado.',
        '1.4. Os presentes Termos de Uso estabelecem obrigações contratadas de livre e espontânea vontade, por tempo indeterminado, entre a COMPSIM e as pessoas físicas ou jurídicas, assinantes ou não assinantes, que utilizarem ou visitarem a Plataforma da COMPSIM (“Usuários”).',
        '1.5. A aceitação do presente instrumento é imprescindível para o acesso à Plataforma da COMPSIM e para a utilização dos seus Produtos e Serviços. Caso não concorde com as disposições destes Termos, o Usuário não deve acessá-la ou utilizá-los. Além disso, o Usuário não poderá se escusar dos Termos, alegando ignorância sobre as suas condições, inclusive quanto a eventuais modificações nas suas disposições.',
      ]],
      ['Direito de propriedade intelectual', [
        'Em nenhuma hipótese haverá transferência de qualquer direito de propriedade intelectual no âmbito deste contrato de Termos e Condições de Uso. Todos os direitos de proriedade dos Produtos e Serviços deste site são da COMPSIM Treinamentos Ltda.',
      ]],
      ['Produtos e serviços', [
        'Os Produtos e Serviços deste site são acessados a partir de licença que deve ser utyilizada em um prazo máximo de 6 meses a contar da data de aquisição.',
        'O acesso aos Produtos e Serviços desenvolvidos pela COMPSIM são individuais e intransferíveis. É proibido o compartilhamento de senhas e acessos aos Produtos e Serviços.',
      ]],
      ['Foro', [
        'Fica estabelecido o Foro da Cidade de São Paulo - SP como o único competente para esclarecer as dúvidas ou controvérsias decorrentes deste contrato de Termos e Condições de Uso.',
        'Data de Publicação: 20/03/2022 - Data da última Revisão: 20/03/2022',
      ]],
    ],
  },
}

export default function LegalDocuments() {
  const [selected, setSelected] = useState('')
  useEffect(() => {
    function update() {
      setSelected(location.hash.slice(1))
    }
    update()
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  useEffect(() => {
    if (Object.hasOwn(documents, selected)) {
      const heading = document.getElementById(selected)
      heading?.focus()
      heading?.scrollIntoView()
    }
  }, [selected])

  const current = Object.hasOwn(documents, selected) ? documents[selected] : null
  return <>
    <nav id="links-institucionais" className="legal-links" aria-label="Documentos institucionais">
      <a href="#privacidade">Política de Privacidade</a>
      <a href="#termos-de-uso">Termos de Uso</a>
      <a href="#inicio">Voltar ao início</a>
    </nav>
    {current && <article className="legal-document" aria-labelledby={selected}>
      <h2 id={selected} tabIndex={-1}>{current.title}</h2>
      {current.sections.map(([heading, paragraphs]) => <section key={heading}>
        {heading && <h3>{heading}</h3>}
        {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </section>)}
      <a href="#links-institucionais">Fechar documento</a>
    </article>}
  </>
}
