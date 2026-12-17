# Privacidade e segurança — Conecta Saúde

## Escopo

Projeto educativo sobre ISTs. A revisão é técnica e preliminar; não constitui certificação LGPD nem validação clínica.

## Inventário de dados

| Recurso | Armazenamento ou destino |
| --- | --- |
| Favoritos, recentes, progresso, pontuação e acessibilidade | localStorage: conecta-vermelho-preferences |
| Biblioteca educativa | localStorage: conecta-biblioteca-offline-v1 |
| Páginas educativas e recursos estáticos | Cache Storage: conecta-offline-* |
| Municípios | IBGE |
| Mapas e buscas externas | OpenStreetMap e Google Maps |
| Tradução em Libras | VLibras, mediante ativação |
| Diretório CNES | Arquivos públicos municipais |

O armazenamento local não é criptografado pela aplicação. A exclusão local não apaga registros de terceiros. A hospedagem pode manter registros técnicos.

## Controles implementados

- Redefinição de preferências e biblioteca e exclusão separada do cache.
- Validação inicial dos dados locais.
- Links externos revisados com noopener e noreferrer.
- Relatório de erro da integração revisada da Lovable limitado ao desenvolvimento, com mensagem genérica.
- Cabeçalhos no servidor: nosniff, no-referrer e Permissions-Policy para câmera, microfone e geolocalização.
- CSP em Report-Only, sem bloqueio efetivo.
- Auditoria npm automatizada. Primeira execução: zero vulnerabilidades de produção e quatro moderadas na auditoria completa.

## Critérios de aceite pendentes

- [ ] Verificar cabeçalhos HTTP no domínio publicado.
- [ ] Testar exclusão local e cache, inclusive em duas abas.
- [ ] Testar instalação PWA, navegação offline e atualização.
- [ ] Verificar conexões externas reais e compatibilidade da CSP com SSR, mapas e VLibras.
- [ ] Corrigir ou documentar o risco residual das vulnerabilidades moderadas.
- [ ] Definir responsável pelo tratamento, canal de contato e retenção de registros da hospedagem.
- [ ] Revisar política pública após inventário efetivo dos serviços.
- [ ] Revisar conteúdo de saúde com profissional habilitado.

## Publicação

Não declarar conformidade integral com a LGPD, ausência de rastreamento ou segurança absoluta sem evidências. A política pública permanece preliminar. A aprovação de compilação e testes unitários não substitui os testes de navegador.
