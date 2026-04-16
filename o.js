document.getElementById("validar").addEventListener("click", function () {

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