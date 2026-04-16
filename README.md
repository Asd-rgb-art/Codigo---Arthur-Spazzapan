html - <!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CLT</title>
    <script defer src="o.js"></script>
</head>
<body>

    <form action="/enviar" method="post">
        <label for="nome">Nome:</label>
        <input type="text" id="foda" name="nome" placeholder="Nome do novo escravo" required>
        <br><br>

        <label for="data_nascimento">Data de Nascimento:</label>
        <input type="date" id="dn" name="data_nascimento" required>
        <br><br>

        <label for="profissao">Tipo da Profissão:</label>
        <select name="profissao_tipo" id="profi" required>
            <option value="" selected disabled hidden>Escolha sua Escravidão</option>
            <option value="Carteira Assinada">Campo</option>
            <option value="Concursado">Limpeza</option>
            <option value="Informal">Programar</option>
            <option value="Autonomo">madeira</option>
            <option value="MEI">Corrida</option>
            <option value="Liberal">Ferreiro</option>
        </select>
        <br><br>

        <label for="profissao_especifica">Profissão Específica:</label>
        <input type="text" id="pe" name="profissao_especifica" placeholder="Limpar privada" required>
        <br><br>

        <label for="foto">Anexe uma foto sua:</label><br> 
        <input type="file" name="foto" id="foto" accept="image/*" required>
        <br><br>

        <button type="button" id="validar">Validar</button>
    </form>

    <hr>

    <section id="pedras">
        <h1 id="rn">Nome</h1>
        <h3 id="rd">Data de Nascimento</h3>
        <h3 id="rp">Profissão</h3>
        <img id="rf" width="150">
    </section>

</body>
</html>
Css - 
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, Helvetica, sans-serif;
}

body {
    background: #f4f6f9;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 30px;
}

form {
    background: white;
    padding: 20px;
    border-radius: 10px;
    width: 300px;
    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}

label {
    font-weight: bold;
    display: block;
    margin-top: 10px;
}

input, select {
    width: 100%;
    padding: 8px;
    margin-top: 5px;
    border-radius: 6px;
    border: 1px solid #ccc;
}

button {
    margin-top: 15px;
    padding: 10px;
    width: 48%;
    border: none;
    border-radius: 6px;
    cursor: pointer;
}

#validar {
    background: #ffc107;
}

button[type="submit"] {
    background: #28a745;
    color: white;
}
form button + button {
    margin-left: 4%;
}
#card {
    margin-top: 30px;
    background: white;
    padding: 20px;
    border-radius: 10px;
    width: 300px;
    text-align: center;
    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}

#card h1 {
    margin-bottom: 10px;
}
#card h3 {
    margin: 5px 0;
    color: #555;
}
#card img {
    margin-top: 15px;
    border-radius: 10px;
    max-width: 100%;
}
js - document.getElementById("validar").addEventListener("click", function () {

    let nome = document.getElementById("foda").value;
    let data = document.getElementById("dn").value;
    let tipo = document.getElementById("profi").value;
    let profissao = document.getElementById("pe").value;
    let foto = document.getElementById("foto").files[0];

    if (!nome || !data || !tipo || !profissao || !foto) {
        alert("Vai trabalhar sim!");
        return;
    }

    document.getElementById("rn").textContent = nome;
    document.getElementById("rd").textContent = "Nascimento: " + data;
    document.getElementById("rp").textContent = profissao + " - " + tipo;

    let img = document.getElementById("rf");
    img.src = URL.createObjectURL(foto);
});
