let heroi = ["Pierre", 20000]

switch (true){
    case heroi[1] <= 1000:
        console.log("O Heroi", heroi[0], "é de nivel ", heroi[1], " Ferro")
        break;
    case heroi[1] >= 1001 && heroi[1] <= 2000:
        console.log("O Heroi", heroi[0], "é de nivel ", heroi[1], " Bronze")
        break;
     case heroi[1] >= 2001 && heroi[1] <= 5000:
        console.log("O Heroi", heroi[0], "é de nivel ", heroi[1], " Prata")
        break;
     case heroi[1] >= 5001 && heroi[1] <= 7000:
        console.log("O Heroi", heroi[0], "é de nivel ", heroi[1], " Ouro")
        break;
     case heroi[1] >= 7001 && heroi[1] <= 8000:
        console.log("O Heroi", heroi[0], "é de nivel ", heroi[1], " Platina")
        break;
     case heroi[1] >= 8001 && heroi[1] <= 9000:
        console.log("O Heroi", heroi[0], "é de nivel ", heroi[1], " Ascendente")
        break;
     case heroi[1] >= 9001 && heroi[1] <= 10000:
        console.log("O Heroi", heroi[0], "é de nivel ", heroi[1], " Imortal")
        break;
     case heroi[1] > 10000:
        console.log("O Heroi", heroi[0], "é de nivel ", heroi[1], " Radiante")
        break;
}

