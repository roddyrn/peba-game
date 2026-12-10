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


## Multiplayer P2P (0.16.0)
Use a aba MULTI no GitHub Pages. O anfitrião cria ou retoma uma carreira e gera um convite por piloto. O convidado abre o link/QR no seu aparelho e gera uma resposta. O anfitrião importa a resposta na mesma aba (não navegue para ela). Repita até dez pilotos, incluindo o anfitrião. Todos confirmam prontidão; o elenco é fechado na primeira largada. Carreiras e identidades ficam no armazenamento local; exporte backups privados. Sem Firebase, STUN ou TURN. O QR é gerado localmente pela biblioteca MIT qrcode-generator de Kazuhiko Arase. Leitura interna depende de BarcodeDetector; copiar/colar é alternativa. O WebRTC depende da conectividade entre aparelhos; redes isoladas podem impedir a conexão. Testes reais pendentes.
