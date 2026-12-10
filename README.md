# Rally World / Peba Game

Protótipo de rally em HTML, JavaScript e WebGL, sem dependências externas.

## Execução
Abra `index.html` em um navegador moderno. Para iOS e sensores de movimento, prefira HTTPS (GitHub Pages).

## Publicação
Em Settings > Pages, selecione Deploy from a branch, main, /(root), Save.

## Desenvolvimento
A branch `teste` é destinada às alterações; `main` contém a base de referência. A versão 0.3.0 ainda requer homologação em dispositivos reais.

## Versão 0.5.0
Acesso: https://roddyrn.github.io/peba-game/ — HUD responsivo, ajustes de direção por inclinação e efeitos gráficos. Testes em aparelhos reais pendentes.

## 0.6.0
Campeonato de seis etapas; termine entre os três primeiros para liberar a próxima. Danos e reparos por veículo persistem localmente. A inversão de eixo horizontal pode ser configurada na garagem.

## Multiplayer LAN 0.14.0
Instale Node.js, clone/atualize o repositório e execute `node server.cjs` no computador da rede. Abra em todos os celulares o mesmo endereço HTTP impresso no terminal (porta 8080). Permita a porta no firewall somente na rede privada. Não exponha a porta à internet. A lista de salas é compartilhada pelo servidor; não há convites. A carreira é armazenada em careers.json e a credencial de cada participante no navegador. Preserve ambos para retomar. O modo individual permanece no Pages. HTTP local pode impedir sensores em alguns navegadores; controles manuais permanecem disponíveis. O progresso multiplayer é por etapa e pontuação, não inclui economia/oficina persistente. Se uma etapa for interrompida, repita-a com todos os integrantes.

## Multiplayer no Pages (0.15.0)
Na aba MULTI, expanda Configurar multiplayer. Crie um projeto Firebase, habilite Authentication anônimo e Realtime Database, publique firebase.rules.json, registre um app Web e inclua databaseURL na configuração. Cole o JSON nos aparelhos ou configure window.RALLY_FIREBASE_CONFIG em firebase-config.js na main. Todos usam o mesmo projeto. As salas são visíveis aos usuários autenticados desse projeto, não são filtradas por rede Wi-Fi. A versão usa Realtime Database também para posições durante a corrida (4 Hz); WebRTC ainda não integrado. Não exponha chaves de serviço. As regras são iniciais, com anfitrião confiável e autenticação anônima; revise antes de uso público. Guarde a identidade do navegador para retomar.
