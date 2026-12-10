# Histórico

## 0.21.0
- Prova de conceito GLB externo CC0 Rally Car (tevy.dev, v1), LOD0 garagem, LOD1 corrida alta, LOD2 corrida leve/adversários. Temporariamente compartilhado entre classes; fallback procedural em caso de falha. Dependências externas e orientação visual ainda não homologadas. Danos físicos preservados, deformação visual GLB e rodas animadas pendentes.
- Patagônia: tentativa de carregar textura fotográfica gravel_road da Poly Haven (CC0), com fallback. Demais pistas ainda usam materiais anteriores.
- Sintaxe validada; downloads e renderização no navegador não confirmados.

## 0.20.0
- Novas malhas curvas procedurais independentes para 12 classes de veículos no Babylon.js; dimensões físicas preservadas. Ainda não são assets GLB profissionais.
- Motor avançado habilitado nos oito circuitos; exclusão de montanhas próximas ao corredor da pista, câmera revisada, regras costeiras compartilhadas, barcos e embarcações.
- Sintaxe validada; execução visual, desempenho e ausência de interseções ainda precisam de homologação em aparelho real.

## 0.19.0 — integração experimental Babylon.js
- Motor gráfico opcional nos ajustes, com clássico como padrão e fallback automático. Babylon.js carregado sob demanda via CDN versionado.
- Garagem com PBR, rodas detalhadas e iluminação; Patagônia com texturas procedurais, sombras no perfil alto, cenário, pórtico, bônus e veículos sincronizados à física existente.
- Demais circuitos permanecem no clássico. Malhas ainda procedurais; modelos GLB profissionais, efeitos avançados e homologação mobile reservados às etapas posteriores.
- Sintaxe JavaScript verificada; execução WebGL Babylon e FPS não homologados em aparelho real.

## 0.18.1
- Tempo limite proporcional à extensão e à dificuldade; prazo multiplayer alinhado.
- Cutscene exclusiva de vitória local após conclusão e classificação em primeiro lugar, carro em rotação, prêmio, fogos, champanhe e opção de pular. Pódio normal estático; proteção contra reapresentação multiplayer.
- Sintaxe e cálculo de tempo verificados; homologação visual e multiplayer pendentes.

## 0.18.0
- Chegada com pórtico FINISH, três fileiras quadriculadas e bandeiras; acostamento de 2,5 m por lado com redução de aderência e velocidade, disponível para ultrapassagem.
- Modo espectador após término individual até três finalistas (limite de 110 s); pódio com prêmios, fogos e champanhe. Multiplayer mantém consolidação de todos e premiação por pontos.
- Sintaxe e ordenação isolada do pódio verificadas. Homologação visual e de desempenho pendentes.

## 0.17.2
- Corrigida colisão de nomes entre accept() dos sensores e accept() do multiplayer. Funções renomeadas e chamadas revisadas.
- Teste de regressão isolado com dados reais de orientação e aceleração: três leituras válidas e variação angular confirmada. Homologação física pendente.

## 0.17.1
- Autorizações de movimento e orientação em gestos separados, prioridade ao acelerômetro, cálculo de inclinação por vetor de gravidade e preservação do neutro ao largar.
- Sintaxe e cálculo angular com amostra real verificados. Homologação física no jogo pendente.

## 0.17.0
- Colisões por dimensões dos veículos, separação iterativa, impulsos e danos por seção; adversários e trânsito também participam.
- Deformação procedural das malhas danificadas, sem novos polígonos. Dados de dano enviados no multiplayer; colisões remotas locais ainda não são autoritativas.
- Física em subpassos de até 1/60 s. Sintaxe e teste isolado de contato traseiro e deformação aprovados; homologação visual e FPS pendentes.

## 0.16.7
- Diagnóstico de eventos e permissões, reinstalação de listeners, fallback GravitySensor quando suportado e teste independente com permissões separadas.
- Sintaxe validada; leitura física pendente.

## 0.16.6
- Largada multiplayer, confirmação de prontidão e sincronização de início.

## 0.16.5
- Pistas mais largas (12,4 a 16 m), grid espaçado, trajetórias por faixa e tentativa de ultrapassagem com controle de distância entre rivais; obstáculos afastados da pista.
- Restaurada leitura direta beta/gamma e aceleração lateral do protótipo 0.3; inversão preservada, atualizações do indicador limitadas e prioridade do controle manual.
- HUD inicializado na largada e no reinício. Sintaxe validada; sensores e comportamento dos rivais em dispositivos reais pendentes.

## 0.16.4
- Código de conexão copiável junto ao QR, entrada direta na tela MULTI e na resposta do anfitrião, compatível com links anteriores e espaços/quebras de linha. Fallback de cópia manual.
- Sintaxe verificada; homologação entre aparelhos pendente.

## 0.16.3
- Permissão de sensores solicitável novamente mesmo quando preferência de inclinação está ativa; diagnóstico, fallback manual e recuperação após voltar ao jogo.
- Fluxo QR em duas etapas explícitas, leitura em resolução maior e encerramento da câmera ao trocar de aba.
- Sintaxe validada; teste em iPhone e Android pendente. Bluetooth não implementado devido às restrições do navegador.

## 0.16.2
- Tela multiplayer simplificada: Criar sala e Ler QR Code; nickname solicitado no fluxo, convite gerado automaticamente, resposta interpretada sem botão de aceitar.
- Convite pendente preservado; mensagens de erro específicas; leitor QR local com fallback jsQR para iOS; opções avançadas recolhidas.
- Sintaxe verificada; conexão e leitura em dispositivos reais pendentes.

## 0.16.1
- Reparos 75% mais baratos, upgrades 35% mais baratos em todos os níveis, arredondamento em moedas inteiras.
- Oficina identifica veículo selecionado; upgrades e danos permanecem individuais e todos os carros disponíveis no single player. Progresso existente preservado.
- Sintaxe e cálculo de preços verificados.

## 0.16.0
- Campeonato P2P WebRTC coordenado pelo anfitrião, sem Firebase, servidor de sinalização, STUN ou TURN.
- QR local, links de convite/resposta, elenco fixo, prontidão coletiva, resultados e backups locais.
- Sintaxe validada; homologação real de conexões e QR pendente.

## 0.15.0
- Integração Firebase Authentication anônimo e Realtime Database, configuração guiada no menu MULTI, descoberta de salas e retomada por identidade Firebase.
- Posições em nuvem a 4 Hz; WebRTC ainda pendente. Regras iniciais de acesso e configuração compartilhada opcional.
- Validação sintática concluída; implantação Firebase, teste de regras e testes reais pendentes.

## 0.14.0
- Servidor LAN sem dependências, salas listadas, até dez jogadores, elenco fixado na primeira largada, prontidão obrigatória e histórico persistente.
- Removida a sinalização manual por convite. Modo individual permanece no Pages.
- Teste lógico de elenco e ausência executado; integração em dispositivos reais pendente.

## 0.13.0
- Controles de pausa e reinício com confirmação e preservação de danos na carreira.
- Duelo WebRTC experimental para dois jogadores, sinalização manual, posição remota e comparação de resultados, sem alterações na carreira.
- Validação sintática JavaScript; teste de conexão entre aparelhos e deploy Pages pendentes.

## 0.12.0
- Showroom WebGL com buffer de profundidade, geometria de rodas sem faces sobrepostas, remoção de detalhes coplanares e triângulos degenerados.
- Textura de terreno de 64×64 com mipmaps, iluminação e paleta mais discretas; redução de resolução, faixas de terreno e efeitos no modo leve.
- Validação sintática e coordenadas das 12 malhas; teste visual, compilação de shaders em dispositivos reais e FPS pendentes.

## 0.11.0
- Minimapa translúcido com jogador, adversários, reparos, chegada e distância restante; prévia animada de etapas em Canvas.
- Dois reparos aleatórios por corrida, cada um recupera até 25 pontos de dano do componente mais afetado.
- Três dificuldades persistentes, bloqueadas após a primeira largada; migração de carreiras antigas para Profissional.
- Oito etapas, incluindo duas novas pistas asfaltadas; chegada quadriculada, cenários rurais e costeiros, efeitos de velocidade.
- Validação sintática concluída; homologação visual e de desempenho pendentes.

## 0.10.0
- Doze perfis de veículo, incluindo clássico boxer, esportivo traseiro, roadster, hot rod V8, monoposto e buggy tubular.
- Malhas externas de 334–446 triângulos e variantes simplificadas de 202–284; pneus de diâmetros e larguras distintos, detalhes de cockpit, motor, teto solar e pintura.
- Textura procedural de terreno com variações pseudoaleatórias, remoção de faixas senoidais e suavização do relevo lateral.
- Sintaxe e coordenadas das malhas verificadas; FPS e aparência em dispositivos reais ainda pendentes.

## 0.9.0
- Garagem com navegação por abas, câmera superior e rotação por arraste.
- Malhas abertas com 694–734 triângulos e LOD de 196 triângulos para adversários.
- Qualidade adaptativa, resolução reduzida no modo leve, miniaturas em cache e ilustrações dos seis circuitos.
- Validação sintática e contagem de geometria; testes de FPS e visuais em aparelhos pendentes.

## 0.8.0
- Seis malhas automotivas com perfis distintos, carroceria arredondada, cabine, rodas, aros, raios, retrovisores e iluminação.
- Geometria compartilhada entre garagem, miniaturas e corrida; materiais e instrumentos refinados.
- Validação sintática e verificação de coordenadas finitas das seis malhas; homologação visual e desempenho pendentes.

## 0.7.0
- Refinamento visual de carrocerias, faróis, pintura e instrumentos.
- Integração com a versão 0.6.0, preservando campeonato, danos e reparos, seis veículos e seis circuitos.
- Validação sintática JavaScript; teste em dispositivos reais pendente.

## 0.6.0
- Seis veículos e seis etapas com desbloqueio por pódio.
- Afinidade por cinco superfícies, danos persistentes em quatro seções, reparos individuais e completos.
- Inclinação com inversão horizontal, garagem com carrossel e visualização giratória.
- Relevos mais fortes, terrenos laterais, construções, água e trânsito na etapa final.
- Validação sintática; homologação física e gráfica pendente.

## 0.5.0
- Incorpora a interface 0.4: gauges, garagem redesenhada e ajustes de sensibilidade e resposta.
- Recalibração de inclinação por orientação e retorno aos controles manuais quando não há leitura recente.
- HUD responsivo, rodas cilíndricas, iluminação especular, sombra do jogador, efeitos de clima e impacto e câmera dinâmica.
- Validação sintática JavaScript; homologação em dispositivos reais pendente.

## 0.3.0
- Importação do protótipo Rally World 0.3 com WebGL, direção manual e sensores, garagem e corridas.
- Compatibilidade em dispositivos reais pendente de homologação.
