
        // Feito por Guilherme S Barros

        var prioritario = [];
        var comum = [];
        var rapido = [];
        let senhaCliente;
        
        //Função para contar os clickes        
        clicks = 0;
        function click(){
            clicks += 1; 
        }

        function senhaClientes() {
            atualizarContadores();
            document.getElementById("senha-clientes").innerHTML = senhaCliente;
        }

        //Funções para adicionar uma senha aos Arrays 
        function addComum(){
            click() // Chama a função click
            senhaCliente = "C-"+clicks; // Adiciona o tipo da senha + o Click numa variavel
            comum.push("C-"+clicks); // Adiciona o tipo da senha + o click no Array
            senhaClientes();// Exibe a senha do Cliente no painel
        }
 
        function addRapido(){
            click()
            senhaCliente = "R-"+clicks;
            rapido.push("R-"+clicks);
            senhaClientes();
        }

        function addPrioritario(){
            click()
            senhaCliente = "P-"+clicks;
            prioritario.push("P-"+clicks);
            senhaClientes();
        }
         //Fim das funções


         
        //Função para chamar as senhas Rapidas, com verificação.   
        function chamarRapido(){
            if(rapido.length > 0){
                document.getElementById("visor-tela").innerHTML = rapido[0]; 
                rapido.shift(); atualizarContadores();;
                document.getElementById("numero-caixa").innerHTML = event.target.id; registrarChamada();
            }else{
                chamarPrioritario()
            }
            
            
        }    
        
        //Função para chamar as senhas Prioritarias, com verificação.        
        function chamarPrioritario(){            
            if(prioritario.length > 0){
                document.getElementById("visor-tela").innerHTML = prioritario[0]; 
                prioritario.shift();
                document.getElementById("numero-caixa").innerHTML = event.target.id; registrarChamada();  
            }else if(rapido.length > 0){
                chamarRapido();
            }else if (comum.length > 0){
                chamarComum();
            }else{
                document.getElementById("visor-tela").innerHTML = "Nao ha Senhas";
            }
            
        }

        //Função para chamar as senhas Comums, com verificação.  
        function chamarComum(){  
            if(comum.length >0){
                document.getElementById("visor-tela").innerHTML = comum[0]; 
                comum.shift();atualizarContadores();
                document.getElementById("numero-caixa").innerHTML = event.target.id; registrarChamada();
            }else{
                chamarPrioritario()
            } 
            
        }
        //Fim das funções

        // Pega todos os botoes que existem com a class botoes
        const checkButtons = document.querySelectorAll(".botoes")

        checkButtons.forEach( button => {
            //adicionar a escuta
            button.addEventListener("click" , handleClick)

        })        

        //Quando o botao for clickado, registra o evento e entra no IF          
        function handleClick(event){
            // console.log(event)
            event.preventDefault()
            if(event.target.id == "btn-comum" ){
                addComum()
            }else if(event.target.id == "btn-rapido"){
                addRapido()
            }else if(event.target.id == "btn-prioridade"){
                addPrioritario()
            }else if(event.target.id == "Caixa 1"){
                chamarPrioritario()
            }else if(event.target.id == "Caixa 2"){
                chamarRapido()
            }else if(event.target.id == "Caixa 3"){
                chamarRapido()            
            }else if(event.target.id == "Caixa 4"){
                chamarComum()
            }
        }        
 // Guarda as últimas senhas chamadas e mostra na tela
var historico = [];

function registrarChamada(){
    var senha = document.getElementById("visor-tela").innerHTML;
    var caixa = document.getElementById("numero-caixa").innerHTML;
    historico.unshift(senha + " - " + caixa); // adiciona no começo da lista
    if(historico.length > 5){
        historico.pop(); // mantém só as 5 mais recentes
    }
    var lista = document.getElementById("lista-historico");
    lista.innerHTML = "";
    historico.forEach(function(item){
        var li = document.createElement("li");
        li.textContent = item;
        lista.appendChild(li);
    });
}
// Mostra quantas senhas estão aguardando em cada fila
function atualizarContadores(){
    document.getElementById("qtd-comum").innerHTML = comum.length;
    document.getElementById("qtd-rapido").innerHTML = rapido.length;
    document.getElementById("qtd-prioritario").innerHTML = prioritario.length;
}