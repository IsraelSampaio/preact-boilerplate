# Descrição

<!-- Descreva brevemente as mudanças deste PR -->

## Tipo de Mudança

- [ ] 🐛 Bug fix (mudança que corrige um problema)
- [ ] ✨ Nova feature (mudança que adiciona funcionalidade)
- [ ] 🔧 Refatoração (mudança que não corrige bug nem adiciona feature)
- [ ] 📚 Documentação (mudança apenas na documentação)
- [ ] 🎨 Estilo (formatação, ponto-e-vírgula faltando, etc)
- [ ] ⚡ Performance (mudança que melhora performance)
- [ ] ✅ Teste (adiciona ou corrige testes)
- [ ] 🔨 Build (mudanças no build ou dependências)
- [ ] 📦 TypeScript Migration (migração JS → TS)

## Checklist de Qualidade

### Código
- [ ] Nenhum `any` novo sem justificativa em comentário
- [ ] Imports usando `type` quando possível
- [ ] Componentes `.tsx` com interfaces dedicadas
- [ ] Services com generics quando aplicável
- [ ] Redux slices com `PayloadAction<T>` (se aplicável)

### Validações
- [ ] `npm run typecheck` passa sem erros
- [ ] `npm run build` bem-sucedido
- [ ] `npm run test:unit` passa
- [ ] `npm run lint` sem erros críticos

### Documentação
- [ ] README atualizado (se necessário)
- [ ] Comentários JSDoc/TSDoc em funções públicas
- [ ] Types exportados no `index.ts` da feature (se aplicável)
- [ ] CHANGELOG-TS.md atualizado (para PRs de migração TS)

## Testes

<!-- Descreva os testes que você executou -->

- [ ] Testes unitários
- [ ] Testes de integração
- [ ] Testes E2E
- [ ] Teste manual no browser

## Screenshots / GIFs

<!-- Se aplicável, adicione screenshots ou GIFs -->

## Observações

<!-- Informações adicionais relevantes para os revisores -->

## Impacto

- **Breaking Change?** Sim / Não
- **Requer migração de dados?** Sim / Não
- **Requer atualização de documentação?** Sim / Não

## Revisores Sugeridos

<!-- Marque pessoas que devem revisar este PR -->
@israelsampaio

---

**Para PRs de Migração TypeScript, veja também:**
- [`TYPESCRIPT-MIGRATION.md`](../TYPESCRIPT-MIGRATION.md) - Guia completo
- [`CHANGELOG-TS.md`](../CHANGELOG-TS.md) - Histórico de mudanças
