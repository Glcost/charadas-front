🧩 CHADS | Sistema Gerador de Enigmas
O CHADS é uma plataforma interativa de charadas projetada para desafiar a mente do usuário através de uma interface moderna, minimalista e com efeitos visuais cinemáticos. O software consome uma API para exibir enigmas de forma aleatória ou em uma listagem completa.

✨ Funcionalidades
Entrada Cinemática: Uma página de abertura com animações "fade-in-up", tipografia brutalista e efeitos de fundo tipo nebulosa.

Gerador Aleatório: Na página principal, o usuário pode carregar uma charada aleatória diretamente do servidor.

Cards Interativos (3D Flip): As charadas são exibidas em cards que giram em 3D para revelar a resposta, utilizando perspectiva e transformações CSS.

Listagem Dinâmica: Uma galeria que renderiza automaticamente todas as charadas disponíveis no banco de dados através do consumo de uma rota de API.

Design Responsivo: Interface construída com Tailwind CSS, garantindo adaptabilidade para dispositivos móveis e desktops.

Tratamento de Erros: O sistema detecta e informa visualmente caso o servidor backend não esteja acessível.

🚀 Tecnologias Utilizadas
HTML5: Estruturação semântica das páginas.

Tailwind CSS: Estilização via classes utilitárias e animações customizadas.

JavaScript (ES6+): Lógica de manipulação do DOM e consumo de API assíncrona com async/await.

Fetch API: Interface para requisições HTTP ao backend.

🛠️ Como Executar
1. Requisito do Backend
O software espera que exista uma API rodando localmente na porta 5000.

Endpoint Aleatório: http://localhost:5000/charadas/aleatoria

Endpoint de Lista: http://localhost:5000/charadas

2. Execução do Frontend
Basta abrir o arquivo abertura.html em qualquer navegador moderno para iniciar a experiência.

📂 Estrutura de Arquivos
abertura.html: O "Portal de Entrada" com o botão "Iniciar a Exploração".

index.html: Página principal com o card central e o botão "Nova Charada".

charadas.html: Página de galeria para visualização de todos os enigmas em grade.

script.js: O "cérebro" da aplicação que controla as requisições e animações de giro.

"Não é apenas uma pergunta. É um desafio para sua mente." — Equipe CHADS