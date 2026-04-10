// Capturando os elementos HTML 
const cardinner = document.getElementById('card-inner')
const campoPergunta = document.getElementById('pergunta')
const campoResposta = document.getElementById('resposta')
const btnNova = document.getElementById('btn-nova')
const listaCharadasContainer = document.getElementById('lista-charadas')
const som = new Audio('assets/sound/dragon-studio-bell-ring-390294.mp3')

// Evento que faz o card girar - Apenas na index
if (cardinner) {
    cardinner.addEventListener("click", () => {
            som.play()
        cardinner.classList.toggle('[transform:rotateY(180deg)]')
    })
}


// Função que ira buscar as charadas no backend

async function buscarCharada() {
    try {

        const baseUrl = "https://api-charadas-9tdf.vercel.app"
        const endPoint = '/charadas/aleatoria'
        //pra ver se a rota ta funcionando


        // Busca assincrona da rota concatenada
        const respostaApi = await fetch(baseUrl + endPoint)


        const dados = await respostaApi.json()
        console.log(dados)



        campoPergunta.textContent = dados.pergunta
        campoResposta.textContent = dados.resposta

    } catch (erro) {
        campoPergunta.textContent = "Erro ao conectar a API"
        console.error('Erro de Busca:', erro);
    }

}
// Busca inicial da charada aleatória (apenas se os elementos existirem)
if (campoPergunta && campoResposta) {
    buscarCharada()
}

if (btnNova) {
    btnNova.addEventListener("click", () => {
        buscarCharada()
    })
}

async function listarCharadas() {
    try {
        if (!listaCharadasContainer) return; // Executa apenas na index com lista

        listaCharadasContainer.innerHTML = '<p class="text-gray-400 col-span-full text-center py-10">Carregando charadas...</p>';

        const baseUrl = "https://api-charadas-9tdf.vercel.app"
        const endPoint = '/charadas'
        const respostaApi = await fetch(baseUrl + endPoint)

        const dados = await respostaApi.json()
        
        listaCharadasContainer.innerHTML = ''; // Limpar aviso de carregamento

        if (!dados || dados.length === 0) {
            listaCharadasContainer.innerHTML = '<p class="text-orange-400 col-span-full text-center text-xl font-medium py-10">Nenhuma charada encontrada.</p>';
            return;
        }

        // Renderizar a lista de charadas
        dados.forEach(charada => {
            const card = document.createElement('div');
            // Design inovador: Ocultar a resposta até haver hover
            card.className = "group relative w-full h-48 md:h-56 [perspective:1000px] cursor-pointer";
            card.innerHTML = `
                <div class="relative w-full h-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateX(180deg)] shadow-xl rounded-2xl">
                    <!-- Frente do Card (Pergunta) -->
                    <div class="absolute inset-0 [backface-visibility:hidden] bg-gray-900 border border-gray-800 group-hover:border-blue-500 rounded-2xl flex flex-col items-center justify-center p-6 text-center transition-colors">
                        <span class="text-blue-500 font-bold uppercase tracking-widest text-xs mb-3 block">Pergunta</span>
                        <p class="text-lg md:text-xl font-medium text-white italic line-clamp-4">${charada.pergunta}</p>
                    </div>
                    <!-- Verso do Card (Resposta) -->
                    <div class="absolute inset-0 [backface-visibility:hidden] bg-blue-600 rounded-2xl flex flex-col items-center justify-center p-6 text-center text-white [transform:rotateX(180deg)] border border-blue-400 shadow-blue-500/20 shadow-2xl">
                        <span class="text-blue-200 font-bold uppercase tracking-widest text-xs mb-3 block">Resposta</span>
                        <p class="text-xl md:text-2xl font-bold line-clamp-4">${charada.resposta}</p>
                    </div>
                </div>
            `;
            listaCharadasContainer.appendChild(card);
        });

    } catch (erro) {
        if (listaCharadasContainer) {
            listaCharadasContainer.innerHTML = `
                <div class="col-span-full bg-red-900/30 border border-red-500/50 p-6 rounded-2xl text-center mt-10">
                    <p class="text-red-400 text-xl font-bold mb-2">Erro ao conectar com a API</p>
                    <p class="text-red-300/80 text-sm">Verifique se o backend Node/Flask (porta 5000) está rodando.</p>
                </div>
            `;
        }
        console.error('Erro de Busca:', erro);
    }
}

// Iniciar listagem apenas onde o contêiner existir (charadas.html)
if (listaCharadasContainer) {
    listarCharadas()
}


async function adicionarCharadas() {

    


    
}