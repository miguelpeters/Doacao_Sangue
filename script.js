const form = document.getElementById("formSangue");

const cpfsCadastrados = ["12345678900", "11111111111"];

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value;
    const idade = +document.getElementById("idade").value;
    const peso = +document.getElementById("peso").value;
    const tipo = document.getElementById("tipo").value;
    const telefone = document.getElementById("telefone").value.replace(/\D/g, "");
    const cidade = document.getElementById("cidade").value.trim();
    const estado = document.getElementById("estado").value.trim();

    if (nome.length < 3) return alert("Nome inválido");
    if (!email.includes("@")) return alert("Email inválido");
    if (idade < 16) return alert("Precisa ter mais de 16 anos");
    if (peso < 50) return alert("Peso Inválido");
    if (!tipo) return alert("Selecione o Tipo Sanguíneo");
    if (telefone.length < 10) return alert("Telefone inválido");
    if (!cidade) return alert("Informe a cidade");
    if (!estado) return alert("Informe o estado");


    let informações = [{
        nome,
        email,
        idade,
        peso,
        tipo_saguineo: tipo,
        telefone,
        cidade,
        estado
    }];
    
    
    alert(JSON.stringify(informações, null, ));
    alert("Formulário enviado!");



});