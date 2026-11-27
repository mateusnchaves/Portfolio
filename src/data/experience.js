export const experience = [
  {
    company: 'Imbera Brasil',
    roles: [
      {
        title: 'Aprendiz de Operações de Serviços',
        start: '2026-08',
        end: null,
        highlights: [
          'Dashboard web para monitorar o processo de devoluções, com importação de CSV, filtros, indicadores e gráficos.',
          'Extensão de navegador que automatiza a devolução de notas fiscais no Service (Telecontrol): lê a planilha de devolução, valida cada item e grava nota por nota, com relatório no final.',
          'Extensão que lança em lote os XMLs de notas fiscais de entrada (mais de 117 notas que eram lançadas uma a uma), hoje usada pela equipe da área.',
          'Planilhas operacionais e fórmulas em Excel para cálculos, conferências e acompanhamento do processo.',
        ],
        skills: ['HTML', 'CSS', 'JavaScript', 'Chrome Extensions (MV3)', 'Excel', 'Service / Telecontrol'],
        // Trechos do texto ligados a cada tecnologia, além do próprio nome (passe o mouse numa tag no site).
        aliases: {
          HTML: ['Dashboard web'],
          CSS: ['Dashboard web'],
          JavaScript: ['Dashboard web', 'Extensão'],
          'Chrome Extensions (MV3)': ['Extensão'],
          Excel: ['planilha de devolução'],
        },
      },
      {
        title: 'Aprendiz de Controles Internos',
        start: '2025-10',
        end: '2026-08',
        highlights: [
          'Cadastro e organização de controles de diversas áreas na Plataforma Global de Gestão de Riscos.',
          'Suporte a avaliações de riscos e controles e organização de evidências para auditoria.',
          'Padronização de documentos de processos, rondas de controles e inventários físicos de máquinas e ativos.',
        ],
        skills: ['Gestão de riscos', 'Auditoria', 'Documentação de processos', 'Relatórios'],
        aliases: {
          'Gestão de riscos': ['riscos'],
          'Documentação de processos': ['documentos de processos'],
        },
      },
    ],
  },
];
